import { html } from '../lib/lit.js';
import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';
import './my-duas.js';

// My duʿa list (<my-duas>, private, on this device), then the times when a duʿa is answered, praying for others in
// their absence, and patience in waiting. Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('“Call upon Me; I will respond to you” (40:60). Write what you need and the people you love, then open the list at the times of answer.',
        '«ادْعُونِي أَسْتَجِبْ لَكُمْ» (غافر: ٦٠). اكتب حاجاتك ومن تحب، ثم افتح القائمة في أوقات الإجابة.',
        '« Invoquez-Moi, Je vous répondrai » (40:60). Écris tes besoins et ceux que tu aimes, puis ouvre la liste aux moments d’exaucement.'),
    sections: [
        {
            id: 'list', icon: 'front_hand', title: t('My list', 'قائمتي', 'Ma liste'),
            blocks: [{ html: html`<my-duas></my-duas>` }]
        },
        {
            id: 'times', icon: 'schedule', title: t('Times of answer', 'أوقات الإجابة', 'Les moments d’exaucement'),
            blocks: [
                { cards: [
                    { icon: 'self_improvement', title: t('In sujud', 'في السجود', 'En sujud'), text: t('“The closest a servant is to his Lord is when he is in prostration, so make much duʿa” (Muslim 482).', '«أَقْرَبُ مَا يَكُونُ الْعَبْدُ مِنْ رَبِّهِ وَهُوَ سَاجِدٌ، فَأَكْثِرُوا الدُّعَاءَ» (مسلم ٤٨٢).', '« Le serviteur n’est jamais aussi proche de son Seigneur que prosterné : multipliez donc les invocations » (Mouslim 482).') },
                    { icon: 'campaign', title: t('Between the adhan and the iqama', 'بين الأذان والإقامة', 'Entre l’adhan et l’iqama'), text: t('“A duʿa between the adhan and the iqama is not turned back” (Abu Dawud 521, al-Tirmidhi 212).', '«الدُّعَاءُ لَا يُرَدُّ بَيْنَ الْأَذَانِ وَالْإِقَامَةِ» (أبو داود ٥٢١، الترمذي ٢١٢).', '« L’invocation entre l’adhan et l’iqama n’est pas rejetée » (Abou Dawoud 521, at-Tirmidhi 212).'), go: [{ href: '/adhkar-al-adhan/', label: t('The adhkar of the adhan', 'أذكار الأذان', 'Les adhkar de l’adhan') }] },
                    { icon: 'bedtime', title: t('The last third of the night', 'الثلث الأخير من الليل', 'Le dernier tiers de la nuit'), text: t('Allah descends and says: “Who calls upon Me, that I may answer him? Who asks of Me, that I may give him?” (Bukhari 1145, Muslim 758).', 'ينزل ربنا فيقول: «مَنْ يَدْعُونِي فَأَسْتَجِيبَ لَهُ؟ مَنْ يَسْأَلُنِي فَأُعْطِيَهُ؟» (البخاري ١١٤٥، مسلم ٧٥٨).', 'Allah descend et dit : « Qui M’invoque, que Je lui réponde ? Qui Me demande, que Je lui donne ? » (Boukhari 1145, Mouslim 758).'), go: [{ href: '/salat-at-tahajjud/', label: t('Tahajjud', 'صلاة التهجد', 'Le tahajjud') }] },
                    { icon: 'mosque', title: t('The hour of Friday', 'ساعة الجمعة', 'L’heure du vendredi'), text: t('An hour in which a Muslim who asks Allah for something is given it (Bukhari 935); many scholars sought it in the last hour after ʿAsr.', 'ساعة لا يوافقها عبد مسلم يسأل الله شيئًا إلا أعطاه إياه (البخاري ٩٣٥)، وتحرّاها كثير من العلماء آخر ساعة بعد العصر.', 'Une heure où le musulman qui demande quelque chose à Allah le reçoit (Boukhari 935) ; beaucoup de savants la cherchent dans la dernière heure après ʿAsr.'), go: [{ href: '/saat-al-ijaba/', label: t('The hour of answer', 'ساعة الإجابة', 'L’heure de l’exaucement') }] },
                    { icon: 'flight', title: t('The traveller, the parent, the wronged', 'المسافر والوالد والمظلوم', 'Le voyageur, le parent, l’opprimé'), text: t('“Three duʿas are answered without doubt: the father’s, the traveller’s and the wronged one’s” (Abu Dawud 1536).', '«ثَلَاثُ دَعَوَاتٍ مُسْتَجَابَاتٌ لَا شَكَّ فِيهِنَّ: دَعْوَةُ الْوَالِدِ، وَدَعْوَةُ الْمُسَافِرِ، وَدَعْوَةُ الْمَظْلُومِ» (أبو داود ١٥٣٦).', '« Trois invocations sont exaucées sans aucun doute : celle du père, du voyageur et de l’opprimé » (Abou Dawoud 1536).') },
                    { icon: 'no_meals', title: t('The fasting person', 'الصائم', 'Celui qui jeûne'), text: t('Among those whose duʿa is not turned back: the fasting person until he breaks his fast (al-Tirmidhi 3598).', 'من الذين لا تُرد دعوتهم: الصائم حتى يفطر (الترمذي ٣٥٩٨).', 'Parmi ceux dont l’invocation n’est pas rejetée : celui qui jeûne jusqu’à la rupture (at-Tirmidhi 3598).') },
                    { icon: 'rainy', title: t('In the rain', 'عند نزول المطر', 'Sous la pluie'), text: t('Abu Dawud (2540) mentions the time of rain among the times when a duʿa is not turned back; al-Albani graded it hasan.', 'ذكر أبو داود (٢٥٤٠) وقت المطر من الأوقات التي لا يُرد فيها الدعاء، وحسّنه الألباني.', 'Abou Dawoud (2540) cite le moment de la pluie parmi ceux où l’invocation n’est pas rejetée ; al-Albani l’a jugé bon (hasan).') }
                ] },
                { tip: t('The site tells you when one of these times is on: above your list, and at the bottom of the duʿa pages.', 'ينبّهك الموقع حين يحين أحد هذه الأوقات: فوق قائمتك، وأسفل صفحات الأدعية.', 'Le site te prévient quand l’un de ces moments arrive : au-dessus de ta liste, et en bas des pages d’invocations.'), icon: 'notifications' }
            ]
        },
        {
            id: 'others', icon: 'diversity_3', title: t('Pray for others', 'ادعُ لغيرك', 'Prie pour les autres'),
            blocks: [
                H('“No Muslim servant prays for his brother in his absence but the angel says: And for you the same.”',
                    '«مَا مِنْ عَبْدٍ مُسْلِمٍ يَدْعُو لِأَخِيهِ بِظَهْرِ الْغَيْبِ إِلَّا قَالَ الْمَلَكُ: وَلَكَ بِمِثْلٍ».',
                    '« Aucun serviteur musulman ne prie pour son frère en son absence sans que l’ange ne dise : Et pour toi de même. »',
                    t('Muslim 2732', 'مسلم ٢٧٣٢', 'Mouslim 2732')),
                { p: t('Put your parents, your family, the sick and those who asked you for a duʿa in the “For whom” field: you will not forget them.', 'اكتب والديك وأهلك والمرضى ومن طلب منك الدعاء في خانة «لمن؟»، فلا تنساهم.', 'Mets tes parents, ta famille, les malades et ceux qui t’ont demandé une invocation dans le champ « Pour qui » : tu ne les oublieras pas.') }
            ]
        },
        {
            id: 'patience', icon: 'hourglass_top', title: t('Do not lose patience', 'لا تستعجل', 'Ne perds pas patience'),
            blocks: [
                H('“The duʿa of any of you is answered as long as he is not hasty, saying: I prayed and was not answered.”',
                    '«يُسْتَجَابُ لِأَحَدِكُمْ مَا لَمْ يَعْجَلْ، يَقُولُ: دَعَوْتُ فَلَمْ يُسْتَجَبْ لِي».',
                    '« L’invocation de chacun de vous est exaucée tant qu’il ne s’impatiente pas en disant : J’ai invoqué et je n’ai pas été exaucé. »',
                    t('Bukhari 6340', 'البخاري ٦٣٤٠', 'Boukhari 6340')),
                { p: t('An answer comes in the form Allah knows is best: what you asked for, a harm turned away, or a reward kept for you. When one is answered, mark it, and thank Him.', 'تأتي الإجابة على ما يعلمه الله خيرًا: ما سألت، أو شرّ يُصرف عنك، أو أجر يُدّخر لك. فإذا استُجيبت دعوة فعلّمها، واحمد الله.', 'La réponse vient sous la forme qu’Allah sait la meilleure : ce que tu as demandé, un mal écarté, ou une récompense gardée pour toi. Quand une invocation est exaucée, marque-la, et remercie-Le.') },
                { links: [
                    { href: '/adab-ad-dua/', icon: 'front_hand', label: t('The etiquette of duʿa', 'آداب الدعاء', 'Les règles de l’invocation') },
                    { href: '/adiya-min-al-quran/', icon: 'menu_book', label: t('Duʿas from the Quran', 'أدعية من القرآن', 'Invocations du Coran') },
                    { href: '/ash-shukr/', icon: 'favorite', label: t('Gratitude', 'الشكر', 'La gratitude') }
                ] }
            ]
        }
    ]
};

makeGuideApp('myduas', DOC, { ar: 'دعواتي', en: 'My duʿa list', fr: 'Mes invocations' }, { saveProgress });
