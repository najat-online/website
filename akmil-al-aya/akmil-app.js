import { html } from '../lib/lit.js';
import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';
import '../lib/quran-games.js';

// «Complete the verse» (<next-verse>): a game to test what you have memorised.
const DOC = {
    lead: t('A verse is shown: which one comes after it? A quick test of what you have memorised, on al-Fatiha, al-Mulk and the surahs of Juz ʿAmma.',
        'تُعرض آية: أيّ آية تأتي بعدها؟ اختبار سريع لحفظك في الفاتحة والملك وسور جزء عمّ.',
        'Un verset s’affiche : lequel vient après ? Un test rapide de votre mémorisation, sur al-Fatiha, al-Moulk et les sourates du Juz ʿAmma.'),
    sections: [
        { id: 'game', icon: 'extension', title: t('Complete the verse', 'أكمل الآية', 'Complétez le verset'), blocks: [{ html: html`<next-verse></next-verse>` }] },
        { id: 'more', icon: 'school', title: t('Keep it', 'ثبّت حفظك', 'Consolidez'), blocks: [
            { tip: t('A mistake shows the verse you are not sure of: read that passage again today.', 'الخطأ يدلّك على الموضع الذي لم يثبت: راجعه اليوم.', 'Une erreur montre le passage pas encore sûr : relisez-le aujourd’hui.') },
            { links: [
                { href: '/rattib-al-ayat/', icon: 'reorder', label: t('Put the verses in order', 'رتّب الآيات', 'Remettez les versets en ordre') },
                { href: '/al-mutashabihat/', icon: 'compare_arrows', label: t('Look-alike verses', 'المتشابهات', 'Versets semblables') },
                { href: '/mukhattat-al-hifz/', icon: 'school', label: t('Memorisation planner', 'مخطط الحفظ', 'Plan de mémorisation') }
            ] }
        ] }
    ]
};

makeGuideApp('akmil', DOC, { ar: 'أكمل الآية', en: 'Complete the verse', fr: 'Complétez le verset' }, { saveProgress });
