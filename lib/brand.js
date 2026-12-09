// The same site is served from two domains, each under its own name.
// albayanbook.com is Albayan · البيان; najat.online is Najat · النجاة.
const BRANDS = {
    albayan: { id: 'albayan', domain: 'albayanbook.com', en: 'Albayan', ar: 'البيان', arLi: 'للبيان', fr: 'Albayan' },
    najat: { id: 'najat', domain: 'najat.online', en: 'Najat', ar: 'النجاة', arLi: 'للنجاة', fr: 'Najat' }
};

const host = (typeof location !== 'undefined' ? location.hostname : '').toLowerCase();

export const BRAND = /(^|\.)najat\.online$/.test(host) ? BRANDS.najat : BRANDS.albayan;

/** The brand's name in a language (ar, en or fr). */
export const brandName = (lang = 'en') => BRAND[lang] || BRAND.en;

// The home page's static <title> names Albayan; on another domain, name that domain's site instead.
if (typeof document !== 'undefined' && BRAND.id !== 'albayan') {
    document.querySelector('link[rel="icon"]')?.setAttribute('href', '/favicon-najat.ico');
    document.title = document.title.replace(/Albayan · البيان/g, `${BRAND.en} · ${BRAND.ar}`);
}
