// The same site is served from two domains, each under its own name.
// albayanbook.com is Albayan · البيان; najat.online is Najat · النجاة.
const BRANDS = {
    albayan: { id: 'albayan', domain: 'albayanbook.com', en: 'Albayan', ar: 'البيان', arLi: 'للبيان', fr: 'Albayan' },
    najat: { id: 'najat', domain: 'najat.online', en: 'Najat', ar: 'النجاة', arLi: 'للنجاة', fr: 'Najat' }
};

const host = (typeof location !== 'undefined' ? location.hostname : '').toLowerCase();

export const BRAND = /(^|\.)najat\.online$/.test(host) ? BRANDS.najat : BRANDS.albayan;

/** Where errors are reported: hi@ the domain the reader is on. */
export const REPORT_EMAIL = `hi@${BRAND.domain}`;

const REPORT = {
    ar: ['الإبلاغ عن خطأ', 'الصفحة', 'الخطأ:', 'الصواب أو المصدر الصحيح (إن عرفته):'],
    en: ['Report an error', 'Page', 'The error:', 'The correct text or source (if you know it):'],
    fr: ['Signaler une erreur', 'Page', 'L’erreur :', 'Le texte ou la source corrects (si vous les connaissez) :']
};

/** A mailto: link to report an error on a page, its subject and body in the reader's language. */
export function reportMail(lang = 'ar', page = '', url = typeof location !== 'undefined' ? location.href : '') {
    const [subject, where, error, fix] = REPORT[lang] || REPORT.ar;
    const body = `${where}: ${page ? `${page} · ` : ''}${url}\n\n${error}\n\n\n${fix}\n`;
    return `mailto:${REPORT_EMAIL}?subject=${encodeURIComponent(`${subject} · ${BRAND[lang] || BRAND.en}${page ? ` · ${page}` : ''}`)}&body=${encodeURIComponent(body)}`;
}

/** The brand's name in a language (ar, en or fr). */
export const brandName = (lang = 'en') => BRAND[lang] || BRAND.en;

// The home page's static <title> names Albayan; on another domain, name that domain's site instead.
if (typeof document !== 'undefined' && BRAND.id !== 'albayan') {
    document.querySelector('link[rel="icon"]')?.setAttribute('href', '/favicon-najat.ico');
    document.title = document.title.replace(/Albayan · البيان/g, `${BRAND.en} · ${BRAND.ar}`);
}
