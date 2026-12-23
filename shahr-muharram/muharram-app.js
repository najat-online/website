import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';
import { everyMonth } from '../lib/month-common.js';

// The month of Muharram: a sacred month, «the month of Allah», the best fasting after Ramadan, a pointer to the
// day of Ashura (its own page), the new Hijri year, and what is not established. Hadith numbers checked in /api/hadith.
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
                { p: t('Its jewel is the day of Ashura, the 10th, whose fast expiates the year before it (Muslim 1162), with the 9th alongside it.', 'وجوهرته يوم عاشوراء، العاشر منه، وصيامه يكفّر السنة التي قبله (مسلم ١١٦٢)، ويُصام التاسع معه.', 'Son joyau est le jour de ʿAchoura, le 10, dont le jeûne expie l’année d’avant (Mouslim 1162), avec le 9 à ses côtés.') },
                { links: [{ href: '/yawm-ashura/', icon: 'sailing', label: t('The day of Ashura', 'يوم عاشوراء', 'Le jour de ʿAchoura') }] }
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
                { p: t('No special prayer, duʿa or fast is established for the first night or day of Muharram; the reports about a “duʿa of the start of the year” are not authentic.', 'لم تثبت صلاة ولا دعاء ولا صيام مخصوص لأول ليلة أو أول يوم من محرم، وما يُروى من «دعاء أول السنة» لا يصح.', 'Aucune prière, invocation ou jeûne particulier n’est établi pour la première nuit ou le premier jour de Mouharram ; les récits d’une « invocation du début de l’année » ne sont pas authentiques.') }
            ]
        },
        everyMonth(1)
    ]
};

makeGuideApp('muharram', DOC, { ar: '٠١ · شهر محرم', en: '01 · The month of Muharram', fr: '01 · Le mois de Mouharram' }, { saveProgress });
