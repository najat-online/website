// Text folded for searching: Arabic without harakat, Quranic marks or tatweel, with the forms of alif, ya, ta marbuta
// and waw with hamza made one; Latin without accents and in lower case. Used by the search pages and the home page.

/** One character folded ('' drops it). */
export function foldChar(c) {
    if (/[ً-ٰٟۖ-ۭـ]/.test(c)) return '';
    // ʿayn and hamza marks and apostrophes in transliterations: «duʿa», «Qur’an», «dou'a» are found by «dua», «quran».
    if (/[ʿʾʻʼ'’‘`]/.test(c)) return '';
    if (/[أإآٱ]/.test(c)) return 'ا';
    if (c === 'ى' || c === 'ئ') return 'ي';
    if (c === 'ة') return 'ه';
    if (c === 'ؤ') return 'و';
    return c.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
}

/** The folded text, and for each of its characters the index in the original (to mark a match in it). */
export function folded(s) {
    let f = '';
    const at = [];
    for (let i = 0; i < s.length; i++) { const x = foldChar(s[i]); for (const ch of x) { f += ch; at.push(i); } }
    return { f, at };
}

// Folded texts are kept: long lists (the Quran's 6,236 verses) are folded once, not at every search.
const memo = new Map();
/** The folded text alone. */
export function fold(s) {
    let f = memo.get(s);
    if (f === undefined) { f = folded(s).f; memo.set(s, f); }
    return f;
}
