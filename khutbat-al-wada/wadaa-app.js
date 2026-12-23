import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// The Farewell Sermon: the setting (the Farewell Hajj, 10 AH), then its points as the authentic narrations give
// them, mainly Jabir's long hadith in Muslim and the sermons of the Day of Sacrifice in al-Bukhari. Hadith numbers
// checked in /api/hadith; Muslim by ʿAbd al-Baqi numbers.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });
const J = t('Muslim 1218 (Jabir)', 'مسلم ١٢١٨ (جابر)', 'Mouslim 1218 (Jabir)');

const DOC = {
    lead: t('In the year 10 AH, the Prophet ﷺ made his only Hajj, with more than a hundred thousand Muslims. At ʿArafa and at Mina he spoke words that sum up his message, as if he knew he would not see them there again. He died less than three months later.',
        'في السنة العاشرة للهجرة حجّ النبي ﷺ حجته الوحيدة، ومعه أكثر من مئة ألف مسلم. وفي عرفة ومنى قال كلمات تجمع رسالته، كأنه يعلم أنه لن يلقاهم هناك بعد عامه، وتوفي بعدها بأقل من ثلاثة أشهر.',
        'En l’an 10 H, le Prophète ﷺ fit son unique Hajj, avec plus de cent mille musulmans. À ʿArafa et à Mina, il prononça des paroles qui résument son message, comme s’il savait qu’il ne les reverrait plus là. Il mourut moins de trois mois plus tard.'),
    sections: [
        {
            id: 'sacred', icon: 'gpp_good', title: t('Blood, wealth and honour are sacred', 'حرمة الدماء والأموال والأعراض', 'Le sang, les biens et l’honneur sont sacrés'),
            blocks: [
                H('He asked: “O people, what day is this?” They said: “A sacred day.” — “What land is this?” — “A sacred land.” — “What month is this?” — “A sacred month.” He said: “Then your blood, your wealth and your honour are sacred to you, as sacred as this day of yours, in this land of yours, in this month of yours.”',
                    'قال: «يَا أَيُّهَا النَّاسُ، أَيُّ يَوْمٍ هَذَا؟» قالوا: يوم حرام، قال: «فَأَيُّ بَلَدٍ هَذَا؟» قالوا: بلد حرام، قال: «فَأَيُّ شَهْرٍ هَذَا؟» قالوا: شهر حرام، قال: «فَإِنَّ دِمَاءَكُمْ وَأَمْوَالَكُمْ وَأَعْرَاضَكُمْ عَلَيْكُمْ حَرَامٌ، كَحُرْمَةِ يَوْمِكُمْ هَذَا، فِي بَلَدِكُمْ هَذَا، فِي شَهْرِكُمْ هَذَا».',
                    'Il demanda : « Ô gens, quel jour est-ce ? » Ils dirent : « Un jour sacré. » — « Quelle terre est-ce ? » — « Une terre sacrée. » — « Quel mois est-ce ? » — « Un mois sacré. » Il dit : « Alors votre sang, vos biens et votre honneur vous sont sacrés, aussi sacrés que ce jour, sur cette terre, en ce mois. »',
                    t('Bukhari 1739 (Ibn ʿAbbas)', 'البخاري ١٧٣٩ (ابن عباس)', 'Boukhari 1739 (Ibn ʿAbbas)'))
            ]
        },
        {
            id: 'jahiliyya', icon: 'block', title: t('The ways of ignorance are abolished', 'إبطال أمر الجاهلية', 'Les usages de l’ignorance sont abolis'),
            blocks: [
                { p: t('“Everything from the matters of ignorance is under my feet, abolished. The blood claims of ignorance are abolished, and the first I abolish is our own… The riba of ignorance is abolished, and the first riba I abolish is our own, the riba of al-ʿAbbas ibn ʿAbd al-Muttalib: it is all abolished.” He began with his own family: a reform starts with oneself.',
                    '«أَلَا كُلُّ شَيْءٍ مِنْ أَمْرِ الْجَاهِلِيَّةِ تَحْتَ قَدَمَيَّ مَوْضُوعٌ، وَدِمَاءُ الْجَاهِلِيَّةِ مَوْضُوعَةٌ، وَإِنَّ أَوَّلَ دَمٍ أَضَعُ مِنْ دِمَائِنَا… وَرِبَا الْجَاهِلِيَّةِ مَوْضُوعٌ، وَأَوَّلُ رِبًا أَضَعُ رِبَانَا، رِبَا عَبَّاسِ بْنِ عَبْدِ الْمُطَّلِبِ، فَإِنَّهُ مَوْضُوعٌ كُلُّهُ». فبدأ بأهله: فالإصلاح يبدأ بالنفس.',
                    '« Toute chose des usages de l’ignorance est sous mes pieds, abolie. Les vengeances de sang de l’ignorance sont abolies, et la première que j’abolis est la nôtre… L’usure de l’ignorance est abolie, et la première usure que j’abolis est la nôtre, celle d’al-ʿAbbas ibn ʿAbd al-Mouttalib : elle est entièrement abolie. » Il commença par sa propre famille : une réforme commence par soi.') },
                { p: J },
                { links: [{ href: '/khatar-ar-riba/', icon: 'money_off', label: t('The danger of riba', 'خطر الربا', 'Le danger de l’usure') }] }
            ]
        },
        {
            id: 'women', icon: 'diversity_1', title: t('Fear Allah regarding women', 'اتقوا الله في النساء', 'Craignez Allah au sujet des femmes'),
            blocks: [
                { p: t('“Fear Allah regarding women, for you have taken them by the trust of Allah… and they have a right over you to their provision and their clothing in a good manner.” Among his last public words, a charge for the rights of wives.',
                    '«فَاتَّقُوا اللَّهَ فِي النِّسَاءِ، فَإِنَّكُمْ أَخَذْتُمُوهُنَّ بِأَمَانِ اللَّهِ… وَلَهُنَّ عَلَيْكُمْ رِزْقُهُنَّ وَكِسْوَتُهُنَّ بِالْمَعْرُوفِ». من آخر وصاياه العامة، وصيةٌ بحقوق الزوجات.',
                    '« Craignez Allah au sujet des femmes, car vous les avez prises sous la garantie d’Allah… et elles ont sur vous le droit à leur subsistance et à leur habillement selon le convenable. » Parmi ses dernières paroles publiques, une recommandation pour les droits des épouses.') },
                { p: J },
                { links: [{ href: '/huquq-az-zawjayn/', icon: 'join_full', label: t('The rights of the spouses', 'حقوق الزوجين', 'Les droits des époux') }] }
            ]
        },
        {
            id: 'book', icon: 'menu_book', title: t('What he left us', 'ما ترك فينا', 'Ce qu’il nous a laissé'),
            blocks: [
                { p: t('“I have left among you that which, if you hold to it, you will never go astray: the Book of Allah. You will be asked about me; what will you say?” They said: “We bear witness that you have conveyed, fulfilled and advised.” He raised his finger to the sky, then pointed it at the people: “O Allah, bear witness. O Allah, bear witness,” three times.',
                    '«وَقَدْ تَرَكْتُ فِيكُمْ مَا لَنْ تَضِلُّوا بَعْدَهُ إِنِ اعْتَصَمْتُمْ بِهِ: كِتَابُ اللَّهِ، وَأَنْتُمْ تُسْأَلُونَ عَنِّي، فَمَا أَنْتُمْ قَائِلُونَ؟» قالوا: نشهد أنك قد بلّغت وأدّيت ونصحت، فقال بإصبعه السبابة يرفعها إلى السماء وينكتها إلى الناس: «اللَّهُمَّ اشْهَدْ، اللَّهُمَّ اشْهَدْ» ثلاث مرات.',
                    '« Je vous ai laissé ce qui, si vous vous y attachez, ne vous laissera jamais vous égarer : le Livre d’Allah. On vous interrogera sur moi ; que direz-vous ? » Ils dirent : « Nous témoignons que tu as transmis, accompli et conseillé. » Il leva l’index vers le ciel puis le pointa vers les gens : « Ô Allah, sois témoin. Ô Allah, sois témoin », trois fois.') },
                { p: J },
                H('On ʿArafa, a Friday, this verse was revealed: «الْيَوْمَ أَكْمَلْتُ لَكُمْ دِينَكُمْ وَأَتْمَمْتُ عَلَيْكُمْ نِعْمَتِي وَرَضِيتُ لَكُمُ الْإِسْلَامَ دِينًا» (5:3). ʿUmar said: we know the day and the place where it was revealed.',
                    'نزلت يوم عرفة، يوم جمعة: ﴿الْيَوْمَ أَكْمَلْتُ لَكُمْ دِينَكُمْ وَأَتْمَمْتُ عَلَيْكُمْ نِعْمَتِي وَرَضِيتُ لَكُمُ الْإِسْلَامَ دِينًا﴾ (المائدة ٣)، قال عمر: قد عرفنا ذلك اليوم والمكان الذي نزلت فيه.',
                    'Le jour de ʿArafa, un vendredi, ce verset fut révélé : «الْيَوْمَ أَكْمَلْتُ لَكُمْ دِينَكُمْ وَأَتْمَمْتُ عَلَيْكُمْ نِعْمَتِي وَرَضِيتُ لَكُمُ الْإِسْلَامَ دِينًا» (5:3). ʿOmar dit : nous connaissons le jour et le lieu où il fut révélé.',
                    t('Bukhari 45 (ʿUmar)', 'البخاري ٤٥ (عمر)', 'Boukhari 45 (ʿOmar)'))
            ]
        },
        {
            id: 'equal', icon: 'groups', title: t('One Lord, one father', 'ربكم واحد وأباكم واحد', 'Un seul Seigneur, un seul père'),
            blocks: [
                { p: t('In the days of Tashriq he said: “O people, your Lord is one and your father is one. No Arab is better than a non-Arab, nor a non-Arab than an Arab, nor a red one than a black one, nor a black one than a red one, except by taqwa” (Ahmad, from a man who heard the sermon; graded sahih by al-Albani).',
                    'وقال في أيام التشريق: «يَا أَيُّهَا النَّاسُ، أَلَا إِنَّ رَبَّكُمْ وَاحِدٌ، وَإِنَّ أَبَاكُمْ وَاحِدٌ، أَلَا لَا فَضْلَ لِعَرَبِيٍّ عَلَى أَعْجَمِيٍّ، وَلَا لِعَجَمِيٍّ عَلَى عَرَبِيٍّ، وَلَا لِأَحْمَرَ عَلَى أَسْوَدَ، وَلَا أَسْوَدَ عَلَى أَحْمَرَ، إِلَّا بِالتَّقْوَى» (أحمد عمّن سمع الخطبة، وصححه الألباني).',
                    'Pendant les jours de Tachriq, il dit : « Ô gens, votre Seigneur est un et votre père est un. Aucun Arabe n’est meilleur qu’un non-Arabe, ni un non-Arabe qu’un Arabe, ni un rouge qu’un noir, ni un noir qu’un rouge, sinon par la piété » (Ahmad, d’un homme qui entendit le sermon ; jugé sahih par al-Albani).') },
                { verse: [49, 13] }
            ]
        },
        {
            id: 'convey', icon: 'campaign', title: t('Let those present tell those absent', 'فليبلّغ الشاهد الغائب', 'Que les présents transmettent aux absents'),
            blocks: [
                H('“…Do not return after me to disbelief, striking one another’s necks. Let the one who is present inform the one who is absent, for perhaps the one informed will understand it better than the one who heard it.”',
                    '«…فَلَا تَرْجِعُوا بَعْدِي كُفَّارًا يَضْرِبُ بَعْضُكُمْ رِقَابَ بَعْضٍ، لِيُبَلِّغِ الشَّاهِدُ الْغَائِبَ، فَإِنَّ الشَّاهِدَ عَسَى أَنْ يُبَلِّغَ مَنْ هُوَ أَوْعَى لَهُ مِنْهُ».',
                    '« …Ne redevenez pas après moi des mécréants qui se frappent le cou les uns des autres. Que celui qui est présent informe celui qui est absent, car il se peut que celui qui est informé comprenne mieux que celui qui a entendu. »',
                    t('Bukhari 67 (Abu Bakra)', 'البخاري ٦٧ (أبو بكرة)', 'Boukhari 67 (Abou Bakra)')),
                { tip: t('You are among the absent he spoke to. Pass on one of these points today.', 'أنت من الغائبين الذين خاطبهم، فبلّغ اليوم واحدة من هذه الوصايا.', 'Tu fais partie des absents à qui il s’adressait. Transmets aujourd’hui l’un de ces points.') },
                { links: [{ href: '/al-hajj/', icon: 'terrain', label: t('Hajj', 'الحج', 'Le Hajj') }, { href: '/as-sira-an-nabawiyya/', icon: 'history', label: t('The Seerah', 'السيرة النبوية', 'La Sira') }] }
            ]
        }
    ]
};

makeGuideApp('wadaa', DOC, { ar: 'خطبة الوداع', en: 'The Farewell Sermon', fr: 'Le sermon d’adieu' }, { saveProgress });
