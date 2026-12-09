import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Stillness in the prayer (الطمأنينة): the man who prayed badly (Bukhari 757), the back straight in rukuʿ and sujud
// (Abu Dawud 855, al-Tirmidhi 265), and the one who steals from his prayer (Ahmad, al-Hakim).
const DOC = {
    lead: t('Each position until every bone has settled: without stillness, there is no prayer.',
        'كل ركن حتى يستقرّ كل عظم في موضعه: لا صلاة بلا طمأنينة.',
        'Chaque position jusqu’à ce que chaque os se pose : sans calme, pas de prière.'),
    sections: [
        {
            id: 'story', icon: 'history_edu', title: t('“Go back and pray, for you have not prayed”', '«ارجع فصلِّ فإنك لم تصلِّ»', '« Retourne prier, car tu n’as pas prié »'),
            blocks: [
                { p: t('A man prayed quickly, then greeted the Prophet ﷺ, who said three times: “Go back and pray, for you have not prayed.” The man said: “I know no better, teach me.” He said: “When you stand for the prayer, say Allahu akbar, recite what is easy for you of the Quran, then bow until you are still in bowing, then rise until you stand straight, then prostrate until you are still in prostration, then rise until you are still sitting; and do that in all your prayer” (Bukhari 757, Muslim 397).',
                    'صلّى رجل مسرعاً ثم سلّم على النبي ﷺ، فقال له ثلاثاً: «ارجع فصلِّ فإنك لم تصلِّ»، فقال: والذي بعثك بالحق ما أحسن غيره فعلّمني، فقال: «إذا قمت إلى الصلاة فكبّر، ثم اقرأ ما تيسّر معك من القرآن، ثم اركع حتى تطمئن راكعاً، ثم ارفع حتى تعتدل قائماً، ثم اسجد حتى تطمئن ساجداً، ثم ارفع حتى تطمئن جالساً، وافعل ذلك في صلاتك كلها» (البخاري ٧٥٧، مسلم ٣٩٧).',
                    'Un homme pria vite puis salua le Prophète ﷺ, qui lui dit trois fois : « Retourne prier, car tu n’as pas prié. » L’homme dit : « Je ne sais pas mieux faire, enseigne-moi. » Il dit : « Quand tu te lèves pour prier, dis Allahou akbar, récite ce qui t’est facile du Coran, puis incline-toi jusqu’à être calme incliné, puis redresse-toi jusqu’à être droit, puis prosterne-toi jusqu’à être calme prosterné, puis relève-toi jusqu’à être calme assis ; et fais ainsi dans toute ta prière » (Boukhari 757, Mouslim 397).') }
            ]
        },
        {
            id: 'how', icon: 'timer', title: t('Stillness in each position', 'الطمأنينة في كل ركن', 'Le calme dans chaque position'),
            blocks: [
                { steps: [
                    { title: t('In rukuʿ', 'في الركوع', 'Au roukouʿ'), text: t('Back straight, head level with it, hands on the knees; still long enough to say «Subhana Rabbiya al-ʿAzim» at least once, better three times.', 'الظهر مستوٍ والرأس حياله واليدان على الركبتين، ساكناً قدر «سبحان ربي العظيم» مرة على الأقل، والأفضل ثلاثاً.', 'Dos droit, tête dans son alignement, mains sur les genoux ; calme le temps de dire « Soubhana Rabbiya al-ʿAzim » au moins une fois, mieux trois.') },
                    { title: t('Rising from it', 'الاعتدال منه', 'En se redressant'), text: t('Stand fully straight before going down: “until every bone returns to its place” (Bukhari 828).', 'اعتدل قائماً تماماً قبل أن تهوي: «حتى يعود كل فقار مكانه» (البخاري ٨٢٨).', 'Redresse-toi complètement avant de descendre : « jusqu’à ce que chaque vertèbre reprenne sa place » (Boukhari 828).') },
                    { title: t('In sujud', 'في السجود', 'Dans la prosternation'), text: t('On the seven bones, forehead and nose on the ground, still; not a peck.', 'على الأعضاء السبعة، الجبهة والأنف على الأرض، ساكناً، لا نقراً.', 'Sur les sept os, front et nez au sol, immobile ; pas un picorement.') },
                    { title: t('Between the two prostrations', 'بين السجدتين', 'Entre les deux prosternations'), text: t('Sit up fully, still, and say «Rabbi ighfir li» before the second.', 'اجلس معتدلاً ساكناً وقل: «رب اغفر لي» قبل الثانية.', 'Assieds-toi complètement, calme, et dis « Rabbi ighfir li » avant la seconde.') }
                ] },
                { hadith: { text: t('“The prayer of a man does not suffice when he does not straighten his back in rukuʿ and sujud.”', '«لَا تُجْزِئُ صَلَاةُ الرَّجُلِ حَتَّى يُقِيمَ ظَهْرَهُ فِي الرُّكُوعِ وَالسُّجُودِ».', '« La prière d’un homme ne suffit pas tant qu’il ne redresse pas son dos dans le roukouʿ et la prosternation. »'), ref: t('Abu Dawud 855, al-Tirmidhi 265 (Abu Masʿud)', 'أبو داود ٨٥٥، الترمذي ٢٦٥ (أبو مسعود)', 'Abou Daoud 855, at-Tirmidhi 265 (Abou Masʿoud)') } },
                { tip: t('“The worst thief is the one who steals from his prayer: he does not complete its rukuʿ or its sujud” (Ahmad, al-Hakim).', '«أسوأ الناس سرقةً الذي يسرق من صلاته: لا يتم ركوعها ولا سجودها» (أحمد، الحاكم).', '« Le pire voleur est celui qui vole de sa prière : il n’en complète ni le roukouʿ ni la prosternation » (Ahmad, al-Hakim).') },
                { links: [{ href: '/al-khushu-fis-salat/', icon: 'center_focus_strong', label: t('Khushu in prayer', 'الخشوع في الصلاة', 'Le khouchouʿ') }, { href: '/akhta-fis-salat/', icon: 'report', label: t('Common mistakes', 'أخطاء شائعة', 'Erreurs fréquentes') }] }
            ]
        }
    ]
};

makeGuideApp('tumanina', DOC, { ar: 'الطمأنينة في الصلاة', en: 'Stillness in the prayer', fr: 'Le calme dans la prière' }, { saveProgress });
