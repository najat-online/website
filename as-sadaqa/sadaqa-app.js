import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Sadaqa, voluntary charity (الصدقة): its virtue, the charity that continues, who comes first, every good deed
// a charity, what spoils it, and a checklist. Zakat, the obligatory charity, has its own app.
const DOC = {
    lead: t('“Charity does not decrease wealth.” Give a little, often, in secret, and begin with those closest to you.',
        '«مَا نَقَصَتْ صَدَقَةٌ مِنْ مَالٍ». أعطِ قليلاً دائماً، في السر، وابدأ بالأقربين.',
        '« L’aumône ne diminue pas les biens. » Donnez un peu, souvent, en secret, et commencez par vos proches.'),
    sections: [
        {
            id: 'virtue', icon: 'workspace_premium', title: t('Its virtue', 'فضلها', 'Son mérite'),
            blocks: [
                { verse: [2, 261] },
                { list: [
                    t('“Charity does not decrease wealth, and Allah increases a servant who forgives only in honour” (Muslim 2588).', '«مَا نَقَصَتْ صَدَقَةٌ مِنْ مَالٍ، وَمَا زَادَ اللَّهُ عَبْدًا بِعَفْوٍ إِلَّا عِزًّا» (مسلم ٢٥٨٨).', '« L’aumône ne diminue pas les biens, et Allah n’accroît le serviteur qui pardonne qu’en honneur » (Mouslim 2588).'),
                    t('“Protect yourselves from the Fire, even with half a date” (Bukhari 1417, Muslim 1016).', '«اتَّقُوا النَّارَ وَلَوْ بِشِقِّ تَمْرَةٍ» (البخاري ١٤١٧، مسلم ١٠١٦).', '« Protégez-vous du Feu, ne serait-ce qu’avec une demi-datte » (Boukhari 1417, Mouslim 1016).'),
                    t('“Every man will be in the shade of his charity until judgement is passed between people” (Ahmad 17333, ʿUqba ibn ʿAmir).', '«كُلُّ امْرِئٍ فِي ظِلِّ صَدَقَتِهِ حَتَّى يُفْصَلَ بَيْنَ النَّاسِ» (أحمد ١٧٣٣٣، عقبة بن عامر).', '« Chaque homme sera à l’ombre de son aumône jusqu’à ce que l’on juge entre les gens » (Ahmad 17333, ʿOuqba ibn ʿAmir).'),
                    t('“Charity puts out sin as water puts out fire” (al-Tirmidhi 2616).', '«وَالصَّدَقَةُ تُطْفِئُ الْخَطِيئَةَ كَمَا يُطْفِئُ الْمَاءُ النَّارَ» (الترمذي ٢٦١٦).', '« L’aumône éteint le péché comme l’eau éteint le feu » (at-Tirmidhi 2616).'),
                    t('Every morning two angels come down: one says “O Allah, give the one who spends a replacement”, the other “O Allah, give the one who withholds ruin” (Bukhari 1442, Muslim 1010).', 'ما من يوم إلا وملكان ينزلان، يقول أحدهما: «اللَّهُمَّ أَعْطِ مُنْفِقًا خَلَفًا»، ويقول الآخر: «اللَّهُمَّ أَعْطِ مُمْسِكًا تَلَفًا» (البخاري ١٤٤٢، مسلم ١٠١٠).', 'Chaque matin deux anges descendent : l’un dit « Ô Allah, remplace à celui qui dépense », l’autre « Ô Allah, ruine celui qui retient » (Boukhari 1442, Mouslim 1010).')] }
            ]
        },
        {
            id: 'best', icon: 'star', title: t('The best charity', 'أفضل الصدقة', 'La meilleure aumône'),
            blocks: [
                { list: [
                    t('Given while healthy and wanting to keep it, hoping for wealth and fearing poverty — not left until the last breath (Bukhari 1419).', 'أن تتصدق وأنت صحيح شحيح تخشى الفقر وتأمل الغنى، ولا تُمهل حتى تبلغ الحلقوم (البخاري ١٤١٩).', 'Donnée en bonne santé, attaché à son bien, espérant la richesse et craignant la pauvreté — pas laissée au dernier souffle (Boukhari 1419).'),
                    t('In secret: among the seven in Allah’s shade, “a man who gives charity so secretly that his left hand does not know what his right hand gives” (Bukhari 660). See 2:271.', 'في السر: من السبعة الذين يظلهم الله «رَجُلٌ تَصَدَّقَ بِصَدَقَةٍ فَأَخْفَاهَا حَتَّى لَا تَعْلَمَ شِمَالُهُ مَا تُنْفِقُ يَمِينُهُ» (البخاري ٦٦٠). وانظر البقرة: ٢٧١.', 'En secret : parmi les sept à l’ombre d’Allah, « un homme qui donne une aumône si discrètement que sa main gauche ignore ce que donne sa droite » (Boukhari 660). Voir 2:271.'),
                    t('Water: “The best charity is giving water to drink” (Abu Dawud 1679, Saʿd ibn ʿUbada).', 'سقي الماء: «أَفْضَلُ الصَّدَقَةِ سَقْيُ الْمَاءِ» (أبو داود ١٦٧٩، سعد بن عبادة).', 'L’eau : « La meilleure aumône est de donner à boire » (Abou Daoud 1679, Saʿd ibn ʿOubada).'),
                    t('What you love: “You will not attain righteousness until you spend of what you love” (3:92).', 'مما تحب: «لَنْ تَنَالُوا الْبِرَّ حَتَّى تُنْفِقُوا مِمَّا تُحِبُّونَ» (آل عمران: ٩٢).', 'Ce que vous aimez : « Vous n’atteindrez la piété qu’en dépensant de ce que vous aimez » (3:92).')] }
            ]
        },
        {
            id: 'who', icon: 'family_restroom', title: t('Who comes first', 'من أولى بها', 'Qui passe en premier'),
            blocks: [
                { steps: [
                    { title: t('Your family', 'أهلك', 'Votre famille'), text: t('“When a man spends on his family hoping for the reward, it is a charity for him” (Bukhari 55). “Begin with those you support” (Bukhari 1427).', '«إِذَا أَنْفَقَ الرَّجُلُ عَلَى أَهْلِهِ يَحْتَسِبُهَا فَهُوَ لَهُ صَدَقَةٌ» (البخاري ٥٥)، و«ابْدَأْ بِمَنْ تَعُولُ» (البخاري ١٤٢٧).', '« Quand un homme dépense pour sa famille en espérant la récompense, c’est pour lui une aumône » (Boukhari 55). « Commence par ceux dont tu as la charge » (Boukhari 1427).') },
                    { title: t('Relatives in need', 'الأقارب المحتاجون', 'Les proches dans le besoin'), text: t('“Charity to the poor is a charity; to a relative it is two: a charity and keeping the ties” (al-Tirmidhi 658).', '«الصَّدَقَةُ عَلَى الْمِسْكِينِ صَدَقَةٌ، وَهِيَ عَلَى ذِي الرَّحِمِ ثِنْتَانِ: صَدَقَةٌ وَصِلَةٌ» (الترمذي ٦٥٨).', '« L’aumône au pauvre est une aumône ; au proche, elle en vaut deux : aumône et lien de parenté » (at-Tirmidhi 658).') },
                    { title: t('Neighbours, orphans, the poor and the traveller', 'الجيران واليتامى والفقراء وابن السبيل', 'Voisins, orphelins, pauvres et voyageurs'), text: t('See 2:215 and 2:177.', 'انظر البقرة: ٢١٥ و١٧٧.', 'Voir 2:215 et 2:177.') }] }
            ]
        },
        {
            id: 'jariya', icon: 'water_drop', title: t('Charity that continues', 'الصدقة الجارية', 'L’aumône continue'),
            blocks: [
                { hadith: { text: t('“When a person dies, his deeds end except three: a continuing charity, knowledge that benefits, or a righteous child who prays for him.”', '«إِذَا مَاتَ الْإِنْسَانُ انْقَطَعَ عَنْهُ عَمَلُهُ إِلَّا مِنْ ثَلَاثَةٍ: إِلَّا مِنْ صَدَقَةٍ جَارِيَةٍ، أَوْ عِلْمٍ يُنْتَفَعُ بِهِ، أَوْ وَلَدٍ صَالِحٍ يَدْعُو لَهُ».', '« Quand l’homme meurt, ses œuvres cessent sauf trois : une aumône continue, une science utile, ou un enfant vertueux qui invoque pour lui. »'), ref: t('Muslim 1631 (Abu Hurayra)', 'مسلم ١٦٣١ (أبو هريرة)', 'Mouslim 1631 (Abou Hourayra)') } },
                { cards: [
                    { icon: 'water', title: t('A well or water', 'بئر أو ماء', 'Un puits ou de l’eau'), text: t('Saʿd dug a well for his mother (Abu Dawud 1681).', 'حفر سعد بئراً لأمه (أبو داود ١٦٨١).', 'Saʿd creusa un puits pour sa mère (Abou Daoud 1681).') },
                    { icon: 'park', title: t('A tree', 'غرس شجرة', 'Un arbre'), text: t('What people, birds or beasts eat from it is a charity (Bukhari 2320).', 'ما أكل منه إنسان أو طير أو بهيمة فهو صدقة (البخاري ٢٣٢٠).', 'Ce qu’en mangent les gens, les oiseaux ou les bêtes est une aumône (Boukhari 2320).') },
                    { icon: 'menu_book', title: t('A mushaf, a book, a lesson', 'مصحف أو كتاب أو درس', 'Un mushaf, un livre, une leçon'), text: t('Knowledge that benefits after you.', 'علم يُنتفع به بعدك.', 'Une science utile après vous.') },
                    { icon: 'mosque', title: t('A mosque or a school', 'مسجد أو مدرسة', 'Une mosquée ou une école'), text: t('Even a share in one.', 'ولو بسهم فيه.', 'Même une part.') }] },
                { p: t('Charity for the dead reaches them: a man said his mother died suddenly; he ﷺ said she would be rewarded if he gave on her behalf (Bukhari 1388, Muslim 1004).', 'والصدقة عن الميت تصله: قال رجل إن أمه افتُلتت نفسها، فأخبره ﷺ أن لها أجراً إن تصدق عنها (البخاري ١٣٨٨، مسلم ١٠٠٤).', 'L’aumône pour le défunt lui parvient : un homme dit que sa mère était morte subitement ; il ﷺ lui dit qu’elle serait récompensée s’il donnait pour elle (Boukhari 1388, Mouslim 1004).') }
            ]
        },
        {
            id: 'every', icon: 'sentiment_satisfied', title: t('Every good is a charity', 'كل معروف صدقة', 'Tout bien est une aumône'),
            blocks: [
                { hadith: { text: t('“Every good deed is a charity.”', '«كُلُّ مَعْرُوفٍ صَدَقَةٌ».', '« Tout acte de bien est une aumône. »'), ref: t('Bukhari 6021 (Jabir)', 'البخاري ٦٠٢١ (جابر)', 'Boukhari 6021 (Jabir)') } },
                { list: [
                    t('Your smile to your brother (al-Tirmidhi 1956).', 'تبسّمك في وجه أخيك (الترمذي ١٩٥٦).', 'Votre sourire à votre frère (at-Tirmidhi 1956).'),
                    t('A good word (Bukhari 2989).', 'الكلمة الطيبة (البخاري ٢٩٨٩).', 'Une bonne parole (Boukhari 2989).'),
                    t('Removing something harmful from the road (Muslim 1009).', 'إماطة الأذى عن الطريق (مسلم ١٠٠٩).', 'Ôter un obstacle du chemin (Mouslim 1009).'),
                    t('Helping a man onto his mount or lifting his load (Bukhari 2989).', 'أن تعين الرجل في دابته فتحمله عليها أو ترفع له متاعه (البخاري ٢٩٨٩).', 'Aider un homme à monter sa bête ou à soulever ses bagages (Boukhari 2989).'),
                    t('Each tasbih, tahmid, tahlil and takbir (Muslim 720) — and the two rakʿas of Duha.', 'كل تسبيحة وتحميدة وتهليلة وتكبيرة (مسلم ٧٢٠)، وركعتا الضحى.', 'Chaque tasbih, tahmid, tahlil et takbir (Mouslim 720) — et les deux rakʿas du Douha.')] }
            ]
        },
        {
            id: 'spoil', icon: 'block', title: t('What spoils it', 'ما يُبطلها', 'Ce qui la gâche'),
            blocks: [
                { verse: [2, 264] },
                { list: [
                    t('Reminding the poor of your gift, or hurting them.', 'المنّ والأذى.', 'Rappeler son don au pauvre, ou le blesser.'),
                    t('Showing off: give for Allah alone.', 'الرياء: أعطِ لله وحده.', 'L’ostentation : donnez pour Allah seul.'),
                    t('Giving the worst of what you have (2:267).', 'إعطاء الرديء (البقرة: ٢٦٧).', 'Donner le pire de ce que l’on a (2:267).'),
                    t('Unlawful money: “Allah is Good and accepts only what is good” (Muslim 1015).', 'المال الحرام: «إِنَّ اللَّهَ طَيِّبٌ لَا يَقْبَلُ إِلَّا طَيِّبًا» (مسلم ١٠١٥).', 'L’argent illicite : « Allah est Bon et n’accepte que ce qui est bon » (Mouslim 1015).')] }
            ]
        },
        {
            id: 'check', icon: 'task_alt', title: t('Today', 'اليوم', 'Aujourd’hui'),
            blocks: [
                { check: { id: 'today', items: [
                    { text: t('I gave something, even small', 'تصدّقت ولو بقليل', 'J’ai donné, même peu') },
                    { text: t('In secret', 'في السر', 'En secret'), tag: 'sunnah' },
                    { text: t('To a relative or a neighbour', 'لقريب أو جار', 'À un proche ou un voisin') },
                    { text: t('A smile, a good word, a help', 'ابتسامة أو كلمة طيبة أو عون', 'Un sourire, une bonne parole, une aide') },
                    { text: t('On behalf of someone who died', 'عن ميت', 'Pour un défunt') }] } },
                { links: [{ href: '/az-zakat/', icon: 'payments', label: t('Zakat', 'الزكاة', 'La zakat') }, { href: '/mutabaat-al-ibadat/', icon: 'task_alt', label: t('Daily tracker', 'متابعة العبادات', 'Suivi quotidien') }, { href: '/salat-ad-duha/', icon: 'sunny', label: t('The Duha prayer', 'صلاة الضحى', 'La prière du Douha') }] }
            ]
        }
    ]
};

makeGuideApp('sadaqa', DOC, { ar: 'الصدقة', en: 'Sadaqa, charity', fr: 'L’aumône (sadaqa)' }, { saveProgress });
