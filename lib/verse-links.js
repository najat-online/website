import { html, css } from './lit.js';
import { fetchJson } from './net.js';
import { num } from './i18n.js';
import { linkHadith, hadithStyles } from './hadith-links.js';
import { openVerse } from './hadith-modal.js';

/**
 * Quran references inside a text — «[البقرة: 255]», «[سورة الفاتحة: 2]», «[آل عمران (200)]»,
 * «[البقرة 285 - 286]», «(آل عمران ٣: ١٨)» — become buttons that call open(surah, from, to),
 * usually <bb-verse-modal>.open. With a default surah, «(آية 5)» / «(الآيات 1 – 5)» link too.
 * A match only counts when the name is a surah and the verses exist in it.
 */
const DIGITS = { '٠': 0, '١': 1, '٢': 2, '٣': 3, '٤': 4, '٥': 5, '٦': 6, '٧': 7, '٨': 8, '٩': 9 };
const toInt = s => Number(String(s).replace(/[٠-٩]/g, d => DIGITS[d]));
const fold = s => s.replace(/[ً-ْٰـۖ-ۭ]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه').replace(/^سوره\s+/, '').replace(/\s+/g, ' ').trim();

const N = '[0-9٠-٩]{1,3}';
// [ or (  · optional «سورة» · name · optional surah number and colon · verse · optional range · ] or )
const REF = new RegExp(`([\\[(])\\s*((?:سورة\\s+)?[\\u0621-\\u064A\\u064B-\\u0652\\u0670\\u0640 ]{1,24}?)\\s*(?:${N}\\s*:\\s*)?[:(]?\\s*(${N})(?:\\s*[-–]\\s*(${N}))?\\s*\\)?\\s*([\\])])`, 'g');
const RELATIVE = /^(?:ال|ل)?اي(?:ه|ات|تان|تين)$/;

// Names the texts use for surahs the data stores under another one («غافر» is stored as «المؤمن»).
const ALIASES = {
    9: ['براءة'], 17: ['بني إسرائيل'], 40: ['غافر', 'المؤمن'], 41: ['فصلت', 'حم السجدة'], 47: ['محمد', 'القتال'],
    76: ['الإنسان', 'الدهر'], 94: ['الشرح', 'الانشراح'], 99: ['الزلزلة', 'الزلزال'], 111: ['المسد', 'اللهب'], 112: ['الإخلاص', 'التوحيد']
};

let names = null;
let latinNames = null;
let byNumber = [];

/**
 * A surah's name as English and French texts spell it — «al-Muʾminun», «al-Mouminoun», «Al-Muminoon», «Ya-Sin» —
 * folded to one key: no article, accents, ʿ or ʾ, hyphens or doubled letters, «ou»/«oo» → u, «ee» → i, «ai» → ay.
 */
const foldLatin = n => n.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[ʿʾ'’`]/g, '')
    .replace(/^(?:a[lnrstdz]|adh|ash|ath)[- ]/, '').replace(/[\s-]/g, '')
    .replace(/ou|oo/g, 'u').replace(/ee/g, 'i').replace(/ai/g, 'ay').replace(/(\w)\1+/g, '$1').replace(/([aiu])h$/, '$1');
// Spellings the folding does not bring to the stored one.
const LATIN_ALIASES = { imran: 3, alimran: 3, duha: 93, ikhlas: 112, tawba: 9, bani: 0 };
let loading = null;

/**
 * A surah's stored name («اٰلِ عِمْرٰنَ», «النِّسَآءِ», «قٓ», «الشُّورَىٰ») as plain text to show and to
 * write in a reference: «آل عمران», «النساء», «ق», «الشورى». A reference written with it always links.
 */
const USUAL = { 'ياس': 'يس', 'الرحمان': 'الرحمن', 'سبا': 'سبأ', 'النبا': 'النبأ', 'اليل': 'الليل', 'ابراهيم': 'إبراهيم' };
export function displayName(ar) {
    const plain = ar
        .replace(/^طٰهٰ$/, 'طه')
        .replace(/^ال(ْ?)اَ/, 'الأ').replace(/^ال(ْ?)اِ/, 'الإ')           // «الْاَنْعَامِ» → «الأنعام»
        .replace(/[ىي]ٰ$|ٰ[ىي]$/, 'ى')                       // «الشُّوْرٰي» → «الشورى»
        .replace(/ٰ/g, 'ا')
        .replace(/[ؐ-ًؚ-ٟۖ-ۭ]/g, '').replace(/اا/g, 'آ');
    return USUAL[plain] || plain;   // the stored spelling of a few names is not the usual one
}

/** A surah's name as every app shows it: «سورة البقرة» in Arabic, «Al-Baqara» otherwise. */
export function surahName(s, lang) {
    return lang === 'ar' ? `سورة ${displayName(s.ar)}` : s.name;
}

/**
 * The one way a verse reference is written: «البقرة: ٢٥٥» in Arabic (the form the texts use, so it
 * links too), «Al-Baqara 2:255» otherwise; `to` above `from` gives a range. Digits follow the setting.
 */
export function verseRef(s, from, to, lang) {
    const n = x => num(x, lang);
    const r = to > from ? `${n(from)}–${n(to)}` : n(from);
    return lang === 'ar' ? `${displayName(s.ar)}: ${r}` : `${s.name} ${n(s.n)}:${r}`;
}

/** Surah names and verse counts, loaded once. Resolves when links can be made. */
export function loadSurahs() {
    loading ??= fetchJson('/api/quran/surahs.json').then(({ surahs }) => {
        names = new Map();
        byNumber = surahs;
        for (const s of surahs) {
            // The stored names write a long a as a small alef («اٰلِ عِمْرٰنَ»), texts as a full one
            // («آل عمران»): register both spellings, and the plain one of displayName(), with and without «ال».
            const full = fold(s.ar.replace(/ٰ/g, 'ا')).replace(/اا/g, 'ا');
            for (const key of new Set([fold(s.ar), full, fold(displayName(s.ar)), ...(ALIASES[s.n] || []).map(fold)])) {
                names.set(key, s);
                names.set(key.replace(/^ال/, ''), s);
            }
        }
        latinNames = new Map(surahs.map(s => [foldLatin(s.name), s]));
        for (const [k, n] of Object.entries(LATIN_ALIASES)) if (n) latinNames.set(k, surahs[n - 1]);
        return names;
    });
    return loading;
}

/**
 * A verse reference by surah number, with the surah's name once the names are loaded (loadSurahs):
 * «البقرة: ٣٦», «Al-Baqara 2:36»; until then the numbers alone.
 */
export function refByNumber(n, from, to, lang) {
    const s = byNumber?.[n - 1];
    if (s) return verseRef(s, from, to || from, lang);
    const r = to > from ? `${num(from, lang)}–${num(to, lang)}` : num(from, lang);
    return `${num(n, lang)}:${r}`;
}

export function surahsReady() {
    return names !== null;
}

/**
 * Styles for what linkVerses() draws: the quoted verse between ornaments, in the Quran font,
 * and the reference as a small chip. Hosts add it to their own styles.
 */
const ayahStyles = css`
    .ayah { font-family: var(--bb-font-quran); color: var(--bb-primary-strong); line-height: inherit; }
    .ayah .orn { color: var(--bb-primary); font-family: var(--bb-font-quran); }
    .ayah.block { font-size: 1.1em; }
    .ayah-tr { font-style: italic; color: var(--bb-primary-strong); }
    .ayah-n { font-family: var(--bb-font-quran); color: var(--bb-primary); white-space: nowrap; }
    .vref {
        display: inline-block; margin-inline: .2em; padding: 0 .55em; border: 0; border-radius: 999px;
        font: inherit; font-size: .72em; line-height: 1.9; font-weight: 600; vertical-align: .12em;
        color: var(--bb-primary-strong); background: var(--bb-primary-soft); cursor: pointer; white-space: nowrap;
    }
    .vref:hover, .vref:focus-visible { background: var(--bb-primary); color: var(--bb-on-primary); }
`;
/** The Quran's look, and the hadith links' (quranText links both): one style for every page that shows them. */
export const verseStyles = [ayahStyles, hadithStyles];

// Short vowels and other marks: a line made mostly of them is a quoted verse, not commentary.
const MARKS = /[ً-ْٰۖ-ۭ]/g;
const LETTERS = /[ء-يٱ]/g;
const vowelled = t => {
    const letters = (t.match(LETTERS) || []).length;
    return letters >= 4 && (t.match(MARKS) || []).length / letters > 0.45;
};
const ayah = (text, block = false) => html`<span class="ayah ${block ? 'block' : ''}" lang="ar"><span class="orn">﴿</span>${text.trim()}<span class="orn">﴾</span></span>`;
// «(فمرت به)» — words of the Quran in parentheses, as the tafsir books quote them.
const PAREN = /\(([^()\n\d٠-٩]{2,300})\)/g;
// «﴿إِنَّ اللَّهَ مَعَ الصَّابِرِينَ﴾» — a verse quoted between its ornaments (a lone «﴿١٠﴾» is a verse number).
const ORN = /﴿([^﴿﴾]{1,1500})﴾/g;
// «“Live with them in kindness” (4:19)», «« … » (Al-Baqara 2:255)» — a reference in an English or French text.
const LATIN = /\((?:[A-Z][\w'’-]*(?: [\w'’-]+){0,2} )?(\d{1,3}):(\d{1,3})(?:\s*[-–]\s*(\d{1,3}))?\)/g;
const QUOTED = /(“[^“”]{2,400}”|«[^«»]{2,400}»)\s*$/;
// «(al-Ahzab 21)», «(Hud 102)», «(an-Nahl 90–91)»: a surah named in an English or French text.
const LATIN_NAMED = /\(((?:[A-Za-z]{1,3}-)?[A-Z][\p{L}ʿʾ'’-]+(?: [ʿʾ]?[A-Z][\p{L}ʿʾ'’-]+)?) (\d{1,3})(?:\s*[-–]\s*(\d{1,3}))?\)/gu;
// «سورة الكهف», «Surah al-Kahf», «sourate al-Kahf»: a surah mentioned by name opens in the Quran reader.
const MENTION_AR = /(سورة\s+([ء-يً-ْٰ]+))(\s+(?!سور)([ء-يً-ْٰ]+))?/g;
// The first group is the character before (older Safari has no lookbehind).
const MENTION_LATIN = /(^|[^\p{L}])(([Ss]ura[ht]?|[Ss]ourate)\s+((?:[A-Za-z]{1,3}-)?[A-Z][\p{L}ʿʾ'’-]*))(\s+(?![Ss]ura|[Ss]ourate)([ʿʾ]?[A-Z][\p{L}ʿʾ'’-]*))?/gu;

function split(text, rx, draw) {
    const out = [];
    let last = 0;
    for (const m of text.matchAll(rx)) {
        const part = draw(m, text.slice(last, m.index));
        if (!part) continue;
        out.push(...part);
        last = m.index + m[0].length;
    }
    if (!out.length) return null;
    out.push(text.slice(last));
    return out;
}

function parens(text) {
    return split(text, PAREN, (m, before) => /[ء-ي]/.test(m[1]) && [before, ayah(m[1])]) || [text];
}

function ornaments(text, open, quotes) {
    const rest = t => latin(t, open, quotes);
    const out = split(text, ORN, (m, before) => [...rest(before),
        /^[\s0-9٠-٩]+$/.test(m[1]) ? html`<span class="ayah-n">${m[0]}</span>` : ayah(m[1])]);
    if (!out) return rest(text);
    out.push(...rest(out.pop()));
    return out;
}

function latin(text, open, quotes) {
    const rest = t => (quotes ? parens(t) : [t]);
    if (!names || !open) return rest(text);
    const named = t => {
        const o = split(t, LATIN_NAMED, (m, before) => {
            const su = latinNames?.get(foldLatin(m[1])), from = Number(m[2]), to = m[3] ? Number(m[3]) : from;
            if (!su || from < 1 || to < from || to > su.verses) return null;
            return [...rest(before), html`<button class="vref" type="button" dir="ltr" @click=${e => { e.stopPropagation(); open(su.n, from, to); }}>${m[0].slice(1, -1)}</button>`];
        });
        if (!o) return rest(t);
        o.push(...rest(o.pop()));
        return o;
    };
    const out = split(text, LATIN, (m, before) => {
        const s = byNumber[Number(m[1]) - 1], from = Number(m[2]), to = m[3] ? Number(m[3]) : from;
        if (!s || from < 1 || to < from || to > s.verses) return null;
        const q = before.match(QUOTED);
        return [...(q ? [...named(before.slice(0, q.index)), html`<span class="ayah-tr">${q[1]}</span>`] : named(before)),
            html`<button class="vref" type="button" dir="ltr" @click=${e => { e.stopPropagation(); open(s.n, from, to); }}>${m[0].slice(1, -1)}</button>`];
    });
    if (!out) return named(text);
    out.push(...named(out.pop()));
    return out;
}

/** A surah's link to the Quran reader, for a name found in a text. */
const surahLink = (su, label) => html`<a class="href" href="/al-quran-al-karim/?chapter=${su.n}" @click=${e => e.stopPropagation()}>${label}</a>`;

/** «سورة الكهف», «Surah al-Kahf», «sourate al-Kahf» in a plain part become links to the surah in the reader. */
function mentions(text) {
    if (!names || typeof text !== 'string' || !/سورة|[Ss]ura|[Ss]ourate/.test(text)) return [text];
    // Groups: the label with one word, that word, then the next word with its spaces, and that word.
    const ar = t => split(t, MENTION_AR, (m, before) => {
        const key = w => names.get(fold(w)) || names.get(fold(w).replace(/^ال/, ''));
        const two = m[4] && key(`${m[2]} ${m[4]}`);   // «آل عمران», «بني إسرائيل»
        const su = two || key(m[2]);
        if (!su) return null;
        return two ? [before, surahLink(su, m[0])] : [before, surahLink(su, m[1]), ...(m[3] ? ar(m[3]) : [])];
    }) || [t];
    // Groups: the character before, the label with one word, the keyword, that word, the next word with its spaces, and that word.
    const out = split(text, MENTION_LATIN, (m, before) => {
        const two = m[6] && latinNames.get(foldLatin(`${m[4]} ${m[6]}`));
        const su = two || latinNames.get(foldLatin(m[4]));
        if (!su) return null;
        return [...ar(before + m[1]), ...(two ? [surahLink(su, m[0].slice(m[1].length))] : [surahLink(su, m[2]), m[5] || ''])];
    });
    if (!out) return ar(text);
    out.push(...ar(out.pop()));
    return out;
}

/**
 * Parts of the text, with the Quran in it drawn as Quran: every «﴿…﴾» in the Quran font, and the
 * references as buttons (once the surahs are loaded). The verse quoted just before a reference —
 * «(…) [البقرة: 255]», or a whole vowelled line ending with it — is drawn between ornaments, and
 * in English and French the quote before «(4:19)». With `quotes`, every Arabic «(…)» is a quote
 * of the Quran (the tafsir books write them so). Any text can go through it: without Quran it
 * comes back as it was.
 */
// A line that cites a hadith is not one long verse, however vowelled it is.
const HADITH_IN = /(البخاري|مسلم|الترمذي|أبو داود|أبي داود|ابن ماجه|النسائي|Bukhari|Muslim|Tirmidhi)\s+[0-9٠-٩]/u;

/**
 * «(الحج: 28، 36)» and «(آل عمران 17؛ الذاريات 18)» as one reference each, so every verse is a button:
 * «(الحج: 28)، (الحج: 36)». Left as it is unless every part is a surah and verses it has (a hadith list
 * such as «(البخاري 1، مسلم 1907)» stays text).
 */
function expandLists(text) {
    return text.replace(/\(([^()\n]{3,160})\)/g, (all, inner) => {
        if (!/[؛;،,]/.test(inner)) return all;
        // Parts are cut at «؛» and at a «،» followed by a name; «الحج: 28، 36» stays one part.
        const parts = inner.split(/(\s*[؛;]\s*|\s*[،,]\s*(?=[^\s0-9٠-٩]))/);
        let found = 0;
        const out = parts.map((seg, i) => {
            if (i % 2) return seg;
            const refs = verseList(seg.trim());
            if (!refs) return seg;
            found += refs.length;
            return refs.join('، ');
        });
        // A single verse alone stays as it was; a part that is not a verse (a hadith, a source) stays text.
        return found > 1 || (found && parts.length > 1) ? out.join('') : all;
    });
}

/** «الحج: 28، 36» → ['(الحج: 28)', '(الحج: 36)'], or null if it is not a surah with verses it has. */
function verseList(seg) {
    const m = seg.match(/^((?:سورة\s+)?[ء-يً-ْٰـ ]{1,24}?)\s*:?\s*([0-9٠-٩]+(?:\s*[-–]\s*[0-9٠-٩]+)?(?:\s*[،,]\s*[0-9٠-٩]+(?:\s*[-–]\s*[0-9٠-٩]+)?)*)$/);
    if (!m) return null;
    const label = m[1].trim(), name = fold(label.replace(/^سورة\s+/, ''));
    const su = names.get(name) || names.get(name.replace(/^ال/, ''));
    if (!su) return null;
    const refs = [];
    for (const n of m[2].split(/\s*[،,]\s*/)) {
        const [a, b] = n.split(/\s*[-–]\s*/).map(toInt);
        if (!(a >= 1 && a <= su.verses) || (b && (b < a || b > su.verses))) return null;
        refs.push(`(${label}: ${n})`);
    }
    return refs;
}

export function linkVerses(text, open, surah = 0, opts = {}) {
    const parts = versesIn(text, open, surah, opts);
    if (!names) return parts;
    if (typeof parts === 'string') { const m = mentions(parts); return m.length === 1 ? m[0] : m; }
    return Array.isArray(parts) ? parts.flatMap(p => (typeof p === 'string' ? mentions(p) : [p])) : parts;
}

function versesIn(text, open, surah = 0, { quotes = false } = {}) {
    if (!text || typeof text !== 'string') return text;
    text = text.replace(/\s*<br\s*\/?>\s*/gi, '\n');
    const plainPart = t => ornaments(t, open, quotes);
    if (!names) return text.includes('﴿') ? plainPart(text) : text;
    text = expandLists(text);
    const out = [];
    let last = 0;
    for (const m of String(text).matchAll(REF)) {
        const [all, , rawName, a, b] = m;
        const name = fold(rawName);
        const s = RELATIVE.test(name) ? (surah ? { n: surah, verses: 999 } : null) : names.get(name) || names.get(name.replace(/^ال/, ''));
        const from = toInt(a), to = b ? toInt(b) : from;
        if (!s || from < 1 || to < from || to > s.verses) continue;
        let before = text.slice(last, m.index);
        let quote = null, block = false;
        const p = /﴾\s*$/.test(before) ? null : before.match(/\(([^()\n]{2,400})\)\s*$/);
        if (p && /[ء-ي]/.test(p[1])) {
            quote = p[1];
            before = before.slice(0, p.index);
        } else {
            const start = before.lastIndexOf('\n') + 1;
            const line = before.slice(start);
            const colon = line.lastIndexOf(':');
            const g = line.match(/«([^«»\n]{2,400})»\s*$/);
            if (line.includes('﴿')) {
                // the quote has its ornaments already
            } else if (g && vowelled(g[1])) {
                // «… «مَنْ غَشَّنَا…» (مسلم ١٠١)، «وَيْلٌ لِلْمُطَفِّفِينَ» (المطففين: ١)»: only the «…» just before is the verse
                quote = g[1];
                before = before.slice(0, start + g.index);
            } else if (vowelled(line) && !HADITH_IN.test(line)) {
                quote = line.replace(/^\s*۞\s*/, '');
                before = before.slice(0, start);
                block = start === 0 || before.endsWith('\n');
            } else if (colon >= 0 && vowelled(line.slice(colon + 1))) {
                // «قال تعالى: إِنَّ اللَّهَ …[البقرة: 1]»
                quote = line.slice(colon + 1);
                before = before.slice(0, start + colon + 1) + ' ';
            }
        }
        out.push(...plainPart(before));
        if (quote) out.push(ayah(quote, block));
        const label = all.replace(/^[\[(]\s*|\s*[\])]$/g, '');
        out.push(html`<button class="vref" type="button" @click=${e => { e.stopPropagation(); open(s.n, from, to); }}>${label}</button>`);
        last = m.index + all.length;
    }
    if (!out.length) return /[﴿(«“]/.test(text) ? plainPart(text) : text;
    out.push(...plainPart(text.slice(last)));
    return out;
}

/**
 * linkVerses() for an element that has a <bb-verse-modal>: `this.quran = quranText(this)`, then
 * ${this.quran(text)} in a template. The element redraws once the surahs are loaded.
 */
export function quranText(host) {
    loadSurahs().then(() => host.requestUpdate(), () => {});
    // Verses open over the page, and hadith references («مسلم ٤٨٣») too, as in the guides and the reels.
    return text => linkHadith(linkVerses(text, (s, from, to) => host.renderRoot.querySelector('bb-verse-modal')?.open(s, from, to)));
}

/** Only the «﴿…﴾» of a text drawn as Quran, no buttons: for a text inside a button or a title. */
export function ayahsIn(text) {
    return typeof text === 'string' && text.includes('﴿') ? ornaments(text, null, false) : text;
}

/**
 * Verses and hadith references linked, for an element without its own <bb-verse-modal>: they open in the page's
 * one shared modal. Call loadSurahs().then(() => this.requestUpdate()) once so the verse links appear.
 */
export function richText(text) {
    return linkHadith(linkVerses(text, (s, from, to) => openVerse(s, from, to)));
}
