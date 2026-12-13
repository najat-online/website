import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Men in the Quran (رجال): what makes a man in the Quran — «men whom neither trade nor sale distracts from the
// remembrance of Allah» (24:37), men true to their covenant (33:23, Bukhari 2805), men who love to be pure (9:108),
// the messengers were men (12:109) — the responsibility of qiwama (4:34) as care, and every one of the 27 verses
// where the word رجال occurs, grouped by meaning (found in api/quran/search-ar.json; root رجل in the index).
const DOC = {
    lead: t('“Men whom neither trade nor sale distracts from the remembrance of Allah, the establishing of prayer and the giving of zakat; they fear a Day when hearts and eyes will turn about” (24:37).',
        '﴿رِجَالٌ لَا تُلْهِيهِمْ تِجَارَةٌ وَلَا بَيْعٌ عَنْ ذِكْرِ اللَّهِ وَإِقَامِ الصَّلَاةِ وَإِيتَاءِ الزَّكَاةِ يَخَافُونَ يَوْمًا تَتَقَلَّبُ فِيهِ الْقُلُوبُ وَالْأَبْصَارُ﴾ (النور: ٣٧).',
        '« Des hommes que ni le commerce ni le négoce ne distraient du rappel d’Allah, de l’accomplissement de la prière et de l’acquittement de la zakat ; ils craignent un Jour où les cœurs et les regards seront bouleversés » (24:37).'),
    sections: [
        {
            id: 'tijara', icon: 'storefront', title: t('Men whom no trade distracts', 'رجال لا تلهيهم تجارة', 'Des hommes que nul commerce ne distrait'),
            blocks: [
                { verse: [24, 36, 38] },
                { p: t('In the houses of Allah, morning and evening, there are men: their work is real and their trade is real, yet when the call comes, they leave it. The Quran does not praise those who have no business, but those whose business does not own them.',
                    'في بيوت الله، بالغدوّ والآصال، رجال: عملهم حقيقي وتجارتهم حقيقية، فإذا نودي للصلاة تركوها. لا يمدح القرآن من لا شغل له، بل من لا يملكه شغله.',
                    'Dans les maisons d’Allah, matin et soir, il y a des hommes : leur travail est réel et leur commerce est réel, mais quand vient l’appel, ils le laissent. Le Coran ne loue pas ceux qui n’ont pas d’affaires, mais ceux que leurs affaires ne possèdent pas.') },
                { links: [{ href: '/al-mashy-ilal-masjid/', icon: 'directions_walk', label: t('To the mosque', 'إلى المسجد', 'À la mosquée') }, { href: '/salat-al-jamaa/', icon: 'groups', label: t('Praying in congregation', 'صلاة الجماعة', 'La prière en assemblée') }] }
            ]
        },
        {
            id: 'ahd', icon: 'handshake', title: t('Men true to their covenant', 'رجال صدقوا ما عاهدوا الله عليه', 'Des hommes fidèles à leur engagement'),
            blocks: [
                { verse: [33, 23] },
                { p: t('Anas ibn Malik said this verse came down about his uncle Anas ibn al-Nadr and those like him: he had missed Badr and promised Allah that if He let him witness a battle, Allah would see what he did; at Uhud he was found with more than eighty wounds (Bukhari 2805).',
                    'قال أنس بن مالك: نزلت هذه الآية في عمه أنس بن النضر وأشباهه؛ غاب عن بدر فعاهد الله لئن أشهده قتالاً ليرينّ الله ما يصنع، فوُجد يوم أحد وبه بضع وثمانون ضربة (البخاري ٢٨٠٥).',
                    'Anas ibn Malik dit que ce verset descendit au sujet de son oncle Anas ibn an-Nadr et de ses semblables : absent à Badr, il promit à Allah que s’Il lui faisait voir un combat, Allah verrait ce qu’il ferait ; à Ouhoud on le trouva avec plus de quatre-vingts blessures (Boukhari 2805).') }
            ]
        },
        {
            id: 'tahara', icon: 'water_drop', title: t('Men who love to be pure', 'رجال يحبون أن يتطهروا', 'Des hommes qui aiment se purifier'),
            blocks: [
                { verse: [9, 108] },
                { p: t('The mosque of Quba, founded on taqwa from the first day: its men loved purity, and Allah loves those who purify themselves — in body, and in heart.', 'مسجد قباء، أُسّس على التقوى من أول يوم: رجاله يحبون الطهارة، والله يحب المطّهّرين — في البدن وفي القلب.', 'La mosquée de Qouba, fondée sur la piété dès le premier jour : ses hommes aimaient la pureté, et Allah aime ceux qui se purifient — dans le corps et dans le cœur.') }
            ]
        },
        {
            id: 'rusul', icon: 'campaign', title: t('The messengers were men', 'وما أرسلنا إلا رجالاً', 'Les messagers étaient des hommes'),
            blocks: [
                { verse: [12, 109] },
                { p: t('Also (16:43) and (21:7): men from among their people, who ate, walked in the markets, worked and raised families — so that the message could be lived, not only heard.', 'وكذلك (١٦:٤٣) و(٢١:٧): رجال من أقوامهم، يأكلون ويمشون في الأسواق ويعملون ويربّون، لتكون الرسالة حياةً تُعاش لا قولاً يُسمع فقط.', 'Aussi (16:43) et (21:7) : des hommes de leur peuple, qui mangeaient, marchaient dans les marchés, travaillaient et élevaient leur famille — pour que le message soit vécu, pas seulement entendu.') }
            ]
        },
        {
            id: 'qiwama', icon: 'shield', title: t('A responsibility, not a rank', 'القوامة مسؤولية لا تسلّط', 'Une responsabilité, pas un rang'),
            blocks: [
                { verse: [4, 34] },
                { p: t('Qiwama is standing over the family’s affairs: providing for them, protecting them, carrying their burdens and caring for them. It is a charge he will be asked about, not a licence to dominate: “The best of you are the best to their families” (al-Tirmidhi 3895), and men and women each have what they earned (4:32).',
                    'القوامة قيام على شؤون الأسرة: إنفاق وحماية وتحمّل ورعاية. هي أمانة يُسأل عنها لا تسلّط: «خيركم خيركم لأهله» (الترمذي ٣٨٩٥)، و﴿لِلرِّجَالِ نَصِيبٌ مِمَّا اكْتَسَبُوا وَلِلنِّسَاءِ نَصِيبٌ مِمَّا اكْتَسَبْنَ﴾ (النساء: ٣٢).',
                    'La qiwama, c’est se tenir à la charge des affaires de la famille : pourvoir, protéger, porter ses fardeaux et en prendre soin. C’est une charge dont il rendra compte, non un droit de dominer : « Les meilleurs d’entre vous sont les meilleurs envers leur famille » (at-Tirmidhi 3895), et hommes et femmes ont chacun ce qu’ils ont acquis (4:32).') },
                { links: [{ href: '/az-zawaj/', icon: 'diversity_1', label: t('Marriage', 'الزواج', 'Le mariage') }, { href: '/tarbiyat-al-abna/', icon: 'escalator_warning', label: t('Raising children', 'تربية الأبناء', 'Éduquer ses enfants') }, { href: '/an-nisa-fil-quran/', icon: 'female', label: t('Women in the Quran', 'النساء في القرآن', 'Les femmes dans le Coran') }] }
            ]
        },
        {
            id: 'rujula', icon: 'man', title: t('To be a man', 'معنى الرجولة', 'Être un homme'),
            blocks: [
                { p: t('In the Quran, being a man is not a matter of build or voice; it is a set of deeds. Gathered from its verses:', 'الرجولة في القرآن ليست بنية ولا صوتاً، بل أعمال. مما تجمعه آياته:', 'Dans le Coran, être un homme n’est pas une question de carrure ou de voix ; c’est un ensemble d’actes. Réunis à partir de ses versets :') },
                { cards: [
                    { icon: 'mosque', title: t('Allah before business', 'الله قبل التجارة', 'Allah avant les affaires'), text: t('Remembrance, prayer and zakat, whatever the work (24:37).', 'الذكر والصلاة والزكاة مهما كان العمل (النور: ٣٧).', 'Le rappel, la prière et la zakat, quel que soit le travail (24:37).') },
                    { icon: 'verified', title: t('A word kept', 'الوفاء بالعهد', 'Une parole tenue'), text: t('True to his covenant, steady to the end, without changing (33:23).', 'صادق في عهده، ثابت إلى النهاية، لا يبدّل (الأحزاب: ٢٣).', 'Fidèle à son engagement, constant jusqu’au bout, sans changer (33:23).') },
                    { icon: 'water_drop', title: t('Pure', 'الطهارة', 'Pur'), text: t('Loving purity of body and heart (9:108).', 'يحب طهارة البدن والقلب (التوبة: ١٠٨).', 'Aimant la pureté du corps et du cœur (9:108).') },
                    { icon: 'record_voice_over', title: t('Courage in the truth', 'الشجاعة في الحق', 'Le courage de la vérité'), text: t('Like the believing man of Pharaoh’s family who spoke up (40:28), and the man who came running from the far end of the city (36:20).', 'كمؤمن آل فرعون الذي صدع بالحق (غافر: ٢٨)، والرجل الذي جاء من أقصى المدينة يسعى (يس: ٢٠).', 'Comme le croyant de la famille de Pharaon qui prit la parole (40:28), et l’homme venu en courant du bout de la ville (36:20).') },
                    { icon: 'shield', title: t('Standing for the weak', 'نصرة المستضعفين', 'Défendre les faibles'), text: t('“…and for the oppressed among men, women and children” (4:75).', '﴿وَالْمُسْتَضْعَفِينَ مِنَ الرِّجَالِ وَالنِّسَاءِ وَالْوِلْدَانِ﴾ (النساء: ٧٥).', '« …et pour les opprimés, hommes, femmes et enfants » (4:75).') },
                    { icon: 'self_improvement', title: t('Master of himself', 'ملك نفسه', 'Maître de lui-même'), text: t('“The strong one is not the one who throws others; the strong one controls himself in anger” (Bukhari 6114).', '«ليس الشديد بالصُّرَعة، إنما الشديد الذي يملك نفسه عند الغضب» (البخاري ٦١١٤).', '« Le fort n’est pas celui qui terrasse les autres ; le fort est celui qui se maîtrise dans la colère » (Boukhari 6114).') },
                    { icon: 'home', title: t('Good to his family', 'خيرٌ لأهله', 'Bon envers les siens'), text: t('Providing, protecting, gentle at home (al-Tirmidhi 3895).', 'ينفق ويحمي ويلين في بيته (الترمذي ٣٨٩٥).', 'Il pourvoit, protège, est doux à la maison (at-Tirmidhi 3895).') },
                    { icon: 'fitness_center', title: t('Strong in the good', 'قويٌّ في الخير', 'Fort dans le bien'), text: t('“The strong believer is better and more beloved to Allah than the weak believer, and in both there is good” (Muslim 2664).', '«المؤمن القوي خير وأحب إلى الله من المؤمن الضعيف، وفي كلٍّ خير» (مسلم ٢٦٦٤).', '« Le croyant fort est meilleur et plus aimé d’Allah que le croyant faible, et en chacun il y a du bien » (Mouslim 2664).') }
                ] }
            ]
        },
        {
            id: 'count', icon: 'bar_chart', title: t('Who is mentioned more?', 'من ذُكر أكثر؟', 'Qui est le plus mentionné ?'),
            blocks: [
                { cards: [
                    { icon: 'man', title: t('Men: 57', 'الرجال: ٥٧', 'Les hommes : 57'), text: t('رَجُل (a man) 29 times, رِجال (men) 28 times.', '«رَجُل» ٢٩ مرة، و«رِجال» ٢٨ مرة.', 'رَجُل (un homme) 29 fois, رِجال (des hommes) 28 fois.') },
                    { icon: 'woman', title: t('Women: 85', 'النساء: ٨٥', 'Les femmes : 85'), text: t('امْرَأَة (a woman) 26 times, نِساء (women) 59 times.', '«امْرَأَة» ٢٦ مرة، و«نِساء» ٥٩ مرة.', 'امْرَأَة (une femme) 26 fois, نِساء (des femmes) 59 fois.') },
                    { icon: 'wc', title: t('Male 18, female 24', 'الذكر ١٨، والأنثى ٢٤', 'Mâle 18, femelle 24'), text: t('ذَكَر 18 times; أُنثى 24 times (and أُنثَيَيْن, two females, 6 more).', '«ذَكَر» ١٨ مرة، و«أُنثى» ٢٤ مرة (و«الأُنثَيَيْن» ٦ مرات).', 'ذَكَر 18 fois ; أُنثى 24 fois (et أُنثَيَيْن, deux femelles, 6 de plus).') }
                ] },
                { p: t('So women are named more often than men in the Quran — mostly in the verses of their rights, marriage and family — while “a man” in the singular (29) comes slightly before “a woman” (26). The counts are those of the Quranic Arabic Corpus, as this site’s index groups them; the claim often shared that “man” and “woman” each occur 24 times does not match them, and counts vary with what one includes.',
                    'فالنساء يُذكرن في القرآن أكثر من الرجال — وأكثر ذلك في آيات حقوقهن والزواج والأسرة — بينما «رَجُل» مفرداً (٢٩) أكثر بقليل من «امْرَأَة» (٢٦). والأعداد من المدوّنة القرآنية كما يجمعها المعجم المفهرس في هذا الموقع؛ وما يُتداول من أن «الرجل» و«المرأة» ذُكرا ٢٤ مرة لكلٍّ لا يوافقها، والأعداد تختلف باختلاف ما يُدخل في العدّ.',
                    'Les femmes sont donc nommées plus souvent que les hommes dans le Coran — surtout dans les versets de leurs droits, du mariage et de la famille —, tandis que « un homme » au singulier (29) précède de peu « une femme » (26). Les chiffres sont ceux du Quranic Arabic Corpus, tels que l’index de ce site les regroupe ; l’affirmation souvent partagée selon laquelle « homme » et « femme » apparaissent chacun 24 fois ne leur correspond pas, et les comptes varient selon ce qu’on inclut.') },
                { links: [
                    { href: '/al-mujam-al-mufahras/?r=%D8%B1%D8%AC%D9%84', icon: 'sort_by_alpha', label: t('The root رجل', 'جذر «رجل»', 'La racine رجل') },
                    { href: '/al-mujam-al-mufahras/?r=%D9%86%D8%B3%D9%88', icon: 'sort_by_alpha', label: t('The root نسو', 'جذر «نسو»', 'La racine نسو') },
                    { href: '/al-mujam-al-mufahras/?r=%D9%85%D8%B1%D8%A3', icon: 'sort_by_alpha', label: t('The root مرأ', 'جذر «مرأ»', 'La racine مرأ') }
                ] }
            ]
        },
        {
            id: 'all', icon: 'format_list_bulleted', title: t('The word رجال in the Quran', 'كلمة «رجال» في القرآن', 'Le mot رجال dans le Coran'),
            blocks: [
                { p: t('It occurs in 27 verses. Grouped by what they speak of:', 'وردت في ٢٧ آية، مجموعةً بحسب موضوعها:', 'Il apparaît dans 27 versets. Regroupés selon leur sujet :') },
                { list: [
                    t('Praised men: (24:37), (33:23), (9:108), (48:25).', 'رجال ممدوحون: (٢٤:٣٧)، (٣٣:٢٣)، (٩:١٠٨)، (٤٨:٢٥).', 'Des hommes loués : (24:37), (33:23), (9:108), (48:25).'),
                    t('The messengers were men: (12:109), (16:43), (21:7).', 'الرسل رجال: (١٢:١٠٩)، (١٦:٤٣)، (٢١:٧).', 'Les messagers étaient des hommes : (12:109), (16:43), (21:7).'),
                    t('Men and women, rights and duties: (2:228), (2:282), (4:1), (4:7), (4:32), (4:34), (4:176), (24:31), (33:40).', 'الرجال والنساء حقوقاً وواجبات: (٢:٢٢٨)، (٢:٢٨٢)، (٤:١)، (٤:٧)، (٤:٣٢)، (٤:٣٤)، (٤:١٧٦)، (٢٤:٣١)، (٣٣:٤٠).', 'Hommes et femmes, droits et devoirs : (2:228), (2:282), (4:1), (4:7), (4:32), (4:34), (4:176), (24:31), (33:40).'),
                    t('The oppressed among men: (4:75), (4:98).', 'المستضعفون من الرجال: (٤:٧٥)، (٤:٩٨).', 'Les opprimés parmi les hommes : (4:75), (4:98).'),
                    t('On the Heights, between Paradise and the Fire: (7:46), (7:48).', 'على الأعراف: (٧:٤٦)، (٧:٤٨).', 'Sur les Hauteurs, entre le Paradis et le Feu : (7:46), (7:48).'),
                    t('“On foot” (rijalan, plural of rajil): (2:239), (22:27).', '«رجالاً» أي مشاةً: (٢:٢٣٩)، (٢٢:٢٧).', '« À pied » (rijalan, pluriel de rajil) : (2:239), (22:27).'),
                    t('The people of Lut: (7:81), (27:55), (29:29).', 'قوم لوط: (٧:٨١)، (٢٧:٥٥)، (٢٩:٢٩).', 'Le peuple de Lout : (7:81), (27:55), (29:29).'),
                    t('Warnings: men who sought refuge with jinn (72:6), and those the people of the Fire miss (38:62).', 'تحذير: رجال يعوذون برجال من الجن (٧٢:٦)، ومن افتقدهم أهل النار (٣٨:٦٢).', 'Mises en garde : des hommes qui cherchaient refuge auprès de djinns (72:6), et ceux que les gens du Feu ne voient pas (38:62).')
                ] },
                { links: [
                    { href: '/al-mujam-al-mufahras/?r=%D8%B1%D8%AC%D9%84', icon: 'sort_by_alpha', label: t('The root رجل in the index', 'جذر «رجل» في المعجم المفهرس', 'La racine رجل dans l’index') },
                    { href: '/al-bahth-fil-quran/?q=%D8%B1%D8%AC%D8%A7%D9%84&in=ar', icon: 'search', label: t('Search «رجال» in the Quran', 'ابحث عن «رجال» في القرآن', 'Chercher « رجال » dans le Coran') }
                ] }
            ]
        }
    ]
};

makeGuideApp('rijal', DOC, { ar: 'الرجال في القرآن', en: 'Men in the Quran', fr: 'Des hommes dans le Coran' }, { saveProgress });
