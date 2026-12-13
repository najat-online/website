import { html } from '../lib/lit.js';
import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';
import '../lib/quran-games.js';

// «Put the verses in order» (<order-verses>): the verses of a short surah, shuffled.
const DOC = {
    lead: t('The verses of a short surah are mixed up: tap them in their order. Good for children and for checking the surahs you recite in prayer.',
        'آيات سورة قصيرة مخلوطة: اضغط عليها بترتيبها. نافع للأطفال، ولمراجعة السور التي تقرؤها في الصلاة.',
        'Les versets d’une courte sourate sont mélangés : touchez-les dans leur ordre. Utile pour les enfants et pour vérifier les sourates récitées en prière.'),
    sections: [
        { id: 'game', icon: 'reorder', title: t('Put the verses in order', 'رتّب الآيات', 'Remettez les versets en ordre'), blocks: [{ html: html`<order-verses></order-verses>` }] },
        { id: 'more', icon: 'school', title: t('Keep it', 'ثبّت حفظك', 'Consolidez'), blocks: [
            { links: [
                { href: '/akmil-al-aya/', icon: 'extension', label: t('Complete the verse', 'أكمل الآية', 'Complétez le verset') },
                { href: '/al-ajza-ath-thalatha/', icon: 'auto_stories', label: t('The last three juz', 'الأجزاء الثلاثة الأخيرة', 'Les trois derniers juz') }
            ] }
        ] }
    ]
};

makeGuideApp('rattib', DOC, { ar: 'رتّب الآيات', en: 'Put the verses in order', fr: 'Remettez les versets en ordre' }, { saveProgress });
