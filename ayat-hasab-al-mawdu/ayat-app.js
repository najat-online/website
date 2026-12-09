import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Verses by topic: for each need of the heart (anxiety, grief, parents…), a few verses of the Quran,
// drawn from /api/quran with their translation. Topics after niyatapp.com/verses.
const V = (...refs) => refs.map(verse => ({ verse }));
const T = [
    ['anxiety', 'psychology', t('Anxiety', 'القلق', 'L’anxiété'), V([13, 28], [2, 286], [65, 2, 3], [9, 40])],
    ['hardship', 'landslide', t('Hardship', 'الشدة', 'L’épreuve'), V([94, 5, 6], [2, 214], [65, 7], [29, 2])],
    ['grief', 'sentiment_dissatisfied', t('Grief and sadness', 'الحزن', 'Le chagrin'), V([12, 86], [2, 155, 157], [93, 3])],
    ['patience', 'hourglass_top', t('Patience', 'الصبر', 'La patience'), V([2, 153], [39, 10], [3, 200], [103, 1, 3])],
    ['hope', 'wb_sunny', t('Hope', 'الرجاء', 'L’espoir'), V([39, 53], [12, 87], [15, 56])],
    ['trust', 'handshake', t('Trust in Allah', 'التوكل', 'La confiance en Allah'), V([65, 3], [3, 159], [3, 173], [8, 2])],
    ['forgiveness', 'healing', t('Forgiveness', 'المغفرة', 'Le pardon'), V([39, 53], [4, 110], [3, 135], [24, 22])],
    ['mercy', 'favorite', t('Mercy', 'الرحمة', 'La miséricorde'), V([7, 156], [6, 54], [21, 107])],
    ['gratitude', 'volunteer_activism', t('Gratitude', 'الشكر', 'La gratitude'), V([14, 7], [2, 152], [16, 18], [31, 12])],
    ['guidance', 'explore', t('Guidance', 'الهداية', 'La guidance'), V([1, 6, 7], [2, 2], [17, 9], [29, 69])],
    ['prayer', 'self_improvement', t('Prayer', 'الصلاة', 'La prière'), V([2, 45], [29, 45], [20, 14], [23, 1, 2])],
    ['knowledge', 'school', t('Knowledge', 'العلم', 'Le savoir'), V([96, 1, 5], [20, 114], [39, 9], [58, 11])],
    ['success', 'emoji_events', t('Success', 'الفلاح', 'La réussite'), V([87, 14, 15], [91, 9, 10], [3, 185], [62, 10])],
    ['parents', 'elderly', t('Parents', 'الوالدان', 'Les parents'), V([17, 23, 24], [31, 14], [46, 15])],
    ['children', 'child_care', t('Children', 'الأولاد', 'Les enfants'), V([25, 74], [18, 46], [64, 15], [31, 13])],
    ['marriage', 'diversity_1', t('Marriage', 'الزواج', 'Le mariage'), V([30, 21], [4, 1], [2, 187], [24, 32])],
    ['love', 'favorite_border', t('Love', 'المحبة', 'L’amour'), V([3, 31], [19, 96], [2, 165], [5, 54])],
    ['kindness', 'diversity_3', t('Kindness', 'الإحسان', 'La bonté'), V([2, 83], [4, 36], [41, 34], [3, 159])],
    ['justice', 'balance', t('Justice', 'العدل', 'La justice'), V([4, 135], [5, 8], [16, 90])],
    ['orphans', 'family_restroom', t('Orphans', 'اليتامى', 'Les orphelins'), V([93, 9], [4, 10], [2, 220], [76, 8])],
    ['charity', 'paid', t('Charity', 'الصدقة', 'L’aumône'), V([2, 261], [2, 274], [3, 92], [57, 18])],
    ['wealth', 'payments', t('Wealth and money', 'المال', 'La richesse'), V([18, 46], [63, 9], [2, 268], [34, 39])],
    ['sleep', 'bedtime', t('Sleep', 'النوم', 'Le sommeil'), V([78, 9], [30, 23], [25, 47], [39, 42])],
    ['death', 'hourglass_bottom', t('Death', 'الموت', 'La mort'), V([3, 185], [62, 8], [4, 78], [50, 19])],
    ['paradise', 'park', t('Paradise', 'الجنة', 'Le Paradis'), V([3, 133], [32, 17], [47, 15], [18, 107, 108])]
];

const DOC = {
    lead: t('Whatever you carry today — worry, grief, joy or a question — here are verses that speak to it. Tap a topic.',
        'مهما كان ما تحمله اليوم — همّ أو حزن أو فرح أو سؤال — هذه آيات تخاطبه. اختر موضوعاً.',
        'Quoi que vous portiez aujourd’hui — souci, chagrin, joie ou question —, voici des versets qui y répondent. Choisissez un thème.'),
    sections: T.map(([id, icon, title, blocks]) => ({ id, icon, title, blocks }))
};

makeGuideApp('ayat', DOC, { ar: 'آيات حسب الموضوع', en: 'Verses by topic', fr: 'Versets par thème' }, { saveProgress });
