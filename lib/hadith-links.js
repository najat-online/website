import { html, css } from './lit.js';
import { openHadith } from './hadith-modal.js';

// Hadith references in a text («Bukhari 1936», «مسلم ٤٨٣», «Abou Daoud 1425, 1426») become links
// that open the hadith in a modal over the page (lib/hadith-modal.js); the link itself still goes to
// /al-hadith-an-nabawi/ (?c=collection&h=usual number), for a new tab or a long press. Muslim goes by its usual
// (Arabic) numbering, the Muwatta by the site's.
const BOOKS = [
    ['bukhari', 'al-Bukhari|al-Boukhari|Bukhari|Boukhari|البخاري'],
    ['muslim', 'Muslim|Mouslim|مسلم'],
    ['abudawud', 'Abu Dawud|Abou Daoud|Abou Dawoud|أبو داود|أبي داود'],
    ['tirmidhi', 'al-Tirmidhi|at-Tirmidhi|Tirmidhi|الترمذي'],
    ['nasai', 'al-Nasaʾi|an-Nasaï|al-Nasa\'i|an-Nasa\'i|Nasaʾi|Nasaï|النسائي'],
    ['ibnmajah', 'Ibn Majah|Ibn Maja|ابن ماجه'],
    ['malik', 'Muwatta|Mouwatta|الموطأ']
];
const ID = new Map();
const names = BOOKS.map(([id, n]) => { n.split('|').forEach(x => ID.set(x, id)); return n; }).join('|');
const NUM = '[0-9٠-٩]+';
// The first group is the character before the name (older Safari has no lookbehind).
const REF = new RegExp(`(^|[^\\p{L}])(${names})\\s+(${NUM}(?:\\s*[,،]\\s*${NUM})*)`, 'gu');
const toInt = s => parseInt(s.replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)), 10);

/** A plain click opens the modal; with a modifier key the browser follows the link. */
function open(e, c, h) {
    e.stopPropagation();
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.button) return;
    e.preventDefault();
    openHadith(c, h);
}

/** A string, or parts as linkVerses() returns them: the same, with each hadith reference a link. */
export function linkHadith(parts) {
    if (Array.isArray(parts)) return parts.flatMap(p => (typeof p === 'string' ? linkOne(p) : [p]));
    return typeof parts === 'string' ? linkOne(parts) : parts;
}

function linkOne(text) {
    const out = [];
    let last = 0;
    for (const m of text.matchAll(REF)) {
        const c = ID.get(m[2]);
        out.push(text.slice(last, m.index) + m[1], `${m[2]} `);
        const nums = m[3].split(/(\s*[,،]\s*)/);
        nums.forEach(x => out.push(/[0-9٠-٩]/.test(x)
            ? html`<a class="href" href="/al-hadith-an-nabawi/?c=${c}&h=${toInt(x)}" @click=${e => open(e, c, toInt(x))}>${x}</a>` : x));
        last = m.index + m[0].length;
    }
    if (!out.length) return [text];
    out.push(text.slice(last));
    return out;
}

export const hadithStyles = css`
    /* The padding widens the place a finger can tap without moving the line (inline padding takes no room). */
    a.href { color: var(--ct, var(--c, var(--bb-primary))); font-weight: 600; text-decoration: underline dotted; text-underline-offset: 3px; padding: 8px 3px; margin: -8px -3px; }
`;
