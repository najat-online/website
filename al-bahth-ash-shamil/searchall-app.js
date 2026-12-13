import { html } from '../lib/lit.js';
import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';
import './search-all.js';

// One search for everything (البحث الشامل): <search-all> over the pages, the Quran, the names of Allah, Hisn al-Muslim
// and the Forty, with links to each app's own search for more.
const DOC = {
    lead: t('One box for the whole site: the Quran, Hisn al-Muslim, the names of Allah, the Forty Hadith and the pages.',
        'خانة واحدة للموقع كله: القرآن، وحصن المسلم، وأسماء الله الحسنى، والأربعينيات، والصفحات.',
        'Une seule case pour tout le site : le Coran, Hisn al-Mouslim, les noms d’Allah, les Quarante hadiths et les pages.'),
    sections: [
        {
            id: 'search', icon: 'search', title: t('Search', 'ابحث', 'Chercher'),
            blocks: [
                { html: html`<search-all></search-all>` },
                { links: [
                    { href: '/al-bahth-fil-quran/', icon: 'menu_book', label: t('Quran search', 'البحث في القرآن', 'Recherche dans le Coran') },
                    { href: '/al-bahth-al-mutaqaddim/', icon: 'manage_search', label: t('Advanced Quran search', 'البحث المتقدم في القرآن', 'Recherche avancée dans le Coran') },
                    { href: '/al-mujam-al-mufahras/', icon: 'dictionary', label: t('Quran concordance', 'المعجم المفهرس', 'Concordance du Coran') },
                    { href: '/al-hadith-an-nabawi/', icon: 'library_books', label: t('Hadith collections', 'كتب الحديث', 'Recueils de hadiths') }
                ] }
            ]
        }
    ]
};

makeGuideApp('searchall', DOC, { ar: 'البحث الشامل', en: 'Search everything', fr: 'Tout chercher' }, { saveProgress });
