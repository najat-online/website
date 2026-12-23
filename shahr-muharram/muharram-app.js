import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';
import { everyMonth } from '../lib/month-common.js';

// The month of Muharram: a sacred month, «the month of Allah», the best fasting after Ramadan, the day of Ashura
// and the ninth with it, the new Hijri year, and what is not established. Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('The first month of the Hijri year, one of the four sacred months, and the one the Prophet ﷺ called “the month of Allah”. Its treasure is fasting, and its jewel the day of Ashura.',
        'أول شهور السنة الهجرية، وأحد الأشهر الأربعة الحُرُم، وسمّاه النبي ﷺ «شهر الله». كنزه الصيام، وجوهرته يوم عاشوراء.',
        'Le premier mois de l’année hégirienne, l’un des quatre mois sacrés, que le Prophète ﷺ a appelé « le mois d’Allah ». Son trésor est le jeûne, et son joyau le jour de ʿAchoura.'),
    sections: [
        {
            id: 'sacred', icon: 'shield_moon', title: t('A sacred month', 'شهر حرام', 'Un mois sacré'),
            blocks: [
                { verse: [9, 36, 36] },
                H('“The year is twelve months, four of them sacred: three in a row, Dhu al-Qaʿda, Dhu al-Hijja and al-Muharram, and Rajab of Mudar, between Jumada and Shaʿban.”',
                    '«السَّنَةُ اثْنَا عَشَرَ شَهْرًا، مِنْهَا أَرْبَعَةٌ حُرُمٌ: ثَلَاثَةٌ مُتَوَالِيَاتٌ ذُو الْقَعْدَةِ وَذُو الْحِجَّةِ وَالْمُحَرَّمُ، وَرَجَبُ مُضَرَ الَّذِي بَيْنَ جُمَادَى وَشَعْبَانَ».',
                    '« L’année compte douze mois, dont quatre sacrés : trois consécutifs, Dhou al-Qaʿda, Dhou al-Hijja et al-Mouharram, et Rajab de Moudar, entre Joumada et Chaʿban. »',
                    t('Bukhari 3197', 'البخاري ٣١٩٧', 'Boukhari 3197')),
                { tip: t('“So do not wrong yourselves in them”: a wrong done in a sacred month is graver, and a good deed in it greater.', '«فَلَا تَظْلِمُوا فِيهِنَّ أَنفُسَكُمْ»: الظلم في الأشهر الحرم أعظم، والعمل الصالح فيها أعظم أجرًا.', '« Ne vous faites donc pas de tort en eux » : un tort commis en un mois sacré est plus grave, et une bonne œuvre plus grande.') }
            ]
        },
        {
            id: 'fast', icon: 'nightlight', title: t('The best fasting after Ramadan', 'أفضل الصيام بعد رمضان', 'Le meilleur jeûne après le Ramadan'),
            blocks: [
                H('“The best fasting after Ramadan is in Allah’s month al-Muharram, and the best prayer after the obligatory one is the prayer of the night.”',
                    '«أَفْضَلُ الصِّيَامِ بَعْدَ رَمَضَانَ شَهْرُ اللَّهِ الْمُحَرَّمُ، وَأَفْضَلُ الصَّلَاةِ بَعْدَ الْفَرِيضَةِ صَلَاةُ اللَّيْلِ».',
                    '« Le meilleur jeûne après le Ramadan est celui du mois d’Allah, al-Mouharram, et la meilleure prière après l’obligatoire est la prière de la nuit. »',
                    t('Muslim 1163', 'مسلم ١١٦٣', 'Mouslim 1163')),
                { p: t('Fast what you can of it: Mondays and Thursdays, the three white days (13–15), or more.', 'صم منه ما استطعت: الاثنين والخميس، والأيام البيض (١٣–١٥)، أو أكثر.', 'Jeûnes-en ce que tu peux : les lundis et jeudis, les trois jours blancs (13–15), ou plus.') },
                { links: [{ href: '/siyam-at-tatawwu/', icon: 'nightlight', label: t('Voluntary fasting', 'صيام التطوع', 'Le jeûne surérogatoire') }] }
            ]
        },
        {
            id: 'ashura', icon: 'sailing', title: t('The day of Ashura (10th)', 'يوم عاشوراء (١٠ محرم)', 'Le jour de ʿAchoura (10)'),
            blocks: [
                H('He ﷺ came to Medina and found the Jews fasting the day of Ashura. They said: “It is a good day, on which Allah saved the Children of Israel from their enemy, and Musa fasted it.” He said: “I am closer to Musa than you,” and he fasted it and told others to fast it.',
                    'قدم ﷺ المدينة فرأى اليهود تصوم يوم عاشوراء، فقالوا: هذا يوم صالح، نجّى الله فيه بني إسرائيل من عدوهم، فصامه موسى. قال: «فَأَنَا أَحَقُّ بِمُوسَى مِنْكُمْ»، فصامه وأمر بصيامه.',
                    'Il ﷺ arriva à Médine et trouva les juifs jeûnant le jour de ʿAchoura. Ils dirent : « C’est un jour bon, où Allah a sauvé les fils d’Israël de leur ennemi, et Moussa l’a jeûné. » Il dit : « J’ai plus de droit sur Moussa que vous », et il le jeûna et ordonna de le jeûner.',
                    t('Bukhari 2004', 'البخاري ٢٠٠٤', 'Boukhari 2004')),
                H('“Fasting the day of Ashura, I hope from Allah, expiates the year before it.”',
                    '«وَصِيَامُ يَوْمِ عَاشُورَاءَ أَحْتَسِبُ عَلَى اللَّهِ أَنْ يُكَفِّرَ السَّنَةَ الَّتِي قَبْلَهُ».',
                    '« Le jeûne du jour de ʿAchoura, j’espère d’Allah qu’il expie l’année d’avant. »',
                    t('Muslim 1162', 'مسلم ١١٦٢', 'Mouslim 1162')),
                H('“If I live until next year, I will surely fast the ninth.”',
                    '«لَئِنْ بَقِيتُ إِلَى قَابِلٍ لَأَصُومَنَّ التَّاسِعَ».',
                    '« Si je vis jusqu’à l’an prochain, je jeûnerai certes le neuvième. »',
                    t('Muslim 1134', 'مسلم ١١٣٤', 'Mouslim 1134')),
                { p: t('Ibn ʿAbbas never saw him keener to fast a day for its merit than this day, Ashura, and this month, Ramadan (Bukhari 2006).', 'وقال ابن عباس: ما رأيت النبي ﷺ يتحرّى صيام يوم فضّله على غيره إلا هذا اليوم يوم عاشوراء، وهذا الشهر يعني رمضان (البخاري ٢٠٠٦).', 'Ibn ʿAbbas ne l’a jamais vu plus soucieux de jeûner un jour pour son mérite que ce jour, ʿAchoura, et ce mois, le Ramadan (Boukhari 2006).') },
                { steps: [
                    { title: t('The best', 'الأكمل', 'Le mieux'), text: t('The 9th and the 10th.', 'التاسع والعاشر.', 'Le 9 et le 10.') },
                    { title: t('Also good', 'وحسن أيضًا', 'Bien aussi'), text: t('The 10th and the 11th, if the 9th was missed.', 'العاشر والحادي عشر، لمن فاته التاسع.', 'Le 10 et le 11, si le 9 a été manqué.') },
                    { title: t('At the least', 'وأقلّه', 'Au moins'), text: t('The 10th alone: its reward is not lost.', 'العاشر وحده، ولا يضيع أجره.', 'Le 10 seul : sa récompense n’est pas perdue.') }
                ] }
            ]
        },
        {
            id: 'year', icon: 'calendar_month', title: t('The new Hijri year', 'العام الهجري الجديد', 'La nouvelle année hégirienne'),
            blocks: [
                { p: t('The Hijri calendar was set by ʿUmar, counting from the Hijra, and starting with Muharram. A new year is a moment to take stock: what did last year carry, and what will this one carry?',
                    'وضع عمر رضي الله عنه التقويم الهجري، مبتدئًا من الهجرة، وجعل أوله المحرم. وبداية العام فرصة للمحاسبة: ماذا حمل العام الماضي، وماذا سيحمل هذا العام؟',
                    'Le calendrier hégirien fut fixé par ʿOmar, à partir de l’Hégire, en commençant par Mouharram. Une nouvelle année est un moment pour faire le bilan : qu’a porté l’année passée, et que portera celle-ci ?') },
                { tip: t('No prayer, duʿa or fast is singled out for the last day of the year or the first. Congratulating one another with a good wish is permissible, without making it a rite.', 'لم يثبت تخصيص آخر يوم من العام أو أوله بصلاة أو دعاء أو صيام. والتهنئة بدعاء حسن جائزة، دون أن تُجعل شعيرة.', 'Aucune prière, invocation ou jeûne n’est réservé au dernier jour de l’année ni au premier. Se féliciter par un bon souhait est permis, sans en faire un rite.') },
                { links: [{ href: '/at-taqwim-al-hijri/', icon: 'calendar_month', label: t('The Hijri calendar', 'التقويم الهجري', 'Le calendrier hégirien') }] }
            ]
        },
        {
            id: 'not', icon: 'block', title: t('What is not established', 'ما لم يثبت', 'Ce qui n’est pas établi'),
            blocks: [
                { list: [
                    t('Special prayers or a special duʿa for Ashura night.', 'صلاة مخصوصة أو دعاء مخصوص ليلة عاشوراء.', 'Des prières ou une invocation particulières la nuit de ʿAchoura.'),
                    t('Kohl, bathing, dyeing or cooking special food on Ashura for its reward: the reports about them are not authentic.', 'الاكتحال والاغتسال والخضاب وطبخ أطعمة مخصوصة يوم عاشوراء طلبًا للأجر: أحاديثها لا تصح.', 'Le khôl, le bain, la teinture ou des plats particuliers le jour de ʿAchoura pour la récompense : les récits à leur sujet ne sont pas authentiques.'),
                    t('Making it a day of mourning and self-harm: patience at a calamity is what the Sunnah asks.', 'جعله يوم مأتم ولطم: والسنة الصبر عند المصيبة.', 'En faire un jour de deuil et de coups : la Sunna demande la patience dans l’épreuve.')
                ] }
            ]
        },
        everyMonth(1)
    ]
};

makeGuideApp('muharram', DOC, { ar: 'شهر محرم وعاشوراء', en: 'Muharram and Ashura', fr: 'Mouharram et ʿAchoura' }, { saveProgress });
