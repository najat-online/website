import { APPS, isShown } from './apps.js';
import { fold } from './fold.js';
import { SEARCH_NAMES } from './search-names.js';

/**
 * Finding apps by what a reader types, for the home page's box and the site's search (al-bahth-ash-shamil).
 * The query is cut into words, in any order («zakat calculator», «dua anxiety»); each word is looked for in the
 * app's names (three languages), keywords and search names (lib/search-names.js: «takbeerat al eid»…), all worth the same, then
 * its description in the reader's language. Common spellings
 * of the same word count as one (salah, namaz → salat; wudhu → wudu; jummah → Friday…). Apps that have every
 * word come first; when none has them all, those with the most words (a word no app has, «mubarak», does not
 * empty the list).
 */

// Each line: the spellings a reader may type → what the apps say. All folded (lib/fold.js), so «ʿ», accents and
// hamzas need no variants of their own.
const SAME = [
    [['salah', 'salaah', 'salaat', 'namaz', 'namaaz', 'namaz'], ['salat', 'prayer', 'priere', 'صلاه']],
    [['wudhu', 'wuzu', 'wudoo', 'wuḍu', 'woudou', 'vozu'], ['wudu', 'ablution']],
    [['ghusal', 'ghousl'], ['ghusl']],
    [['jummah', 'jumuah', 'jumma', 'jumaa', 'juma', 'jumah', 'joumoua'], ['friday', 'vendredi', 'jumua', 'جمعه']],
    [['tasbeeh', 'tasbi', 'misbaha', 'subha'], ['tasbih']],
    [['ruqyah', 'roqya', 'roqyah', 'rukya'], ['ruqya']],
    [['doa', 'duaa', 'douaa', 'doua', 'dou\'a', 'supplication'], ['dua', 'invocation']],
    [['koran', 'kuran', 'qur\'an', 'quraan'], ['quran', 'coran']],
    [['azkar', 'athkar', 'zikr', 'dhikir', 'remembrance'], ['adhkar', 'dhikr']],
    [['hadees', 'hadeeth', 'hadis'], ['hadith']],
    [['roza', 'rozah', 'siyam', 'saum', 'sawm', 'ramzan', 'ramadhan'], ['fasting', 'sawm', 'jeune', 'ramadan']],
    [['omra', 'oumra', 'umra'], ['umra', 'omra']],
    [['aid', 'eid-ul', 'eidul'], ['eid']],  // not «aid» for «eid»: it is inside «said», «paid»
    [['qiblah', 'kibla', 'kiblah'], ['qibla']],
    [['zakaat', 'zakah', 'zakath'], ['zakat']],
    [['janazah', 'janaza', 'funeral'], ['janaza', 'funeral', 'funerailles']],
    [['nikkah', 'nikah', 'wedding'], ['marriage', 'nikah', 'mariage']],
    [['tahajud', 'tahajjud', 'qiyam'], ['tahajjud', 'night prayer']],
    [['calculator', 'calculate', 'calcul', 'calculer', 'calculateur'], ['calculat', 'calcul', 'حاسب']],
    [['audio', 'listen', 'recitation', 'mp3', 'reciter'], ['recit', 'listen', 'ecout', 'تلاو']],
    [['calendar', 'calendrier', 'hijri'], ['calendar', 'hijri', 'calendrier']],
    // «règles» is also «rules» in French: not a form of «period».
    [['period', 'periods', 'menses', 'menstruation', 'hayd', 'haid'], ['menstru', 'period', 'حيض']],
    [['depressed', 'depression', 'suicide', 'suicidal', 'hopeless', 'despair'], ['heavy', 'depression', 'despair']],
    [['sad', 'sadness', 'anxious', 'anxiety', 'stress', 'stressed', 'worried'], ['anxiety', 'sadness']]
].map(([typed, means]) => [typed.map(fold), means.map(fold)]);

// Words that say nothing about an app («the prayer of the night»).
const STOP = new Set(['the', 'a', 'an', 'of', 'for', 'in', 'on', 'and', 'to', 'my', 'how', 'what',
    'le', 'la', 'les', 'de', 'des', 'du', 'et', 'en', 'un', 'une', 'pour', 'au',
    'في', 'من', 'على', 'عن', 'و', 'ال'].map(fold));

/** The forms one typed word may take in the apps' texts. */
function forms(w) {
    const out = new Set([w]);
    if (w.length > 4 && w.endsWith('s')) out.add(w.slice(0, -1));  // duas → dua, prayers → prayer
    for (const [typed, means] of SAME) if (typed.includes(w) || means.includes(w)) means.forEach(m => out.add(m));
    return [...out];
}

/** The apps for a query, best first: [{ a, score }]. `lang` picks the description searched. */
export function findApps(q, lang = 'en', max = 24) {
    const whole = fold(String(q || '').trim());
    if (!whole) return [];
    const words = whole.split(/[\s,.;:!?«»"()\-–—/]+/).filter(w => w && !STOP.has(w));
    if (!words.length) words.push(whole);
    const variants = words.map(forms);
    const found = APPS.filter(isShown).map(a => {
        const name = fold(`${a.name.ar} ${a.name.en} ${a.name.fr}`), kw = fold(`${a.keywords || ''} ${(SEARCH_NAMES[a.id] || []).join(' ')}`), desc = fold(a.desc?.[lang] || a.desc?.en || '');
        let hits = 0, score = name.includes(whole) ? 6 : 0;
        for (const vs of variants) {
            const s = vs.some(v => name.includes(v) || kw.includes(v)) ? 3 : vs.some(v => desc.includes(v)) ? 1 : 0;
            if (s) { hits++; score += s; }
        }
        return { a, hits, score };
    }).filter(x => x.hits);
    const best = Math.max(0, ...found.map(x => x.hits));
    return found.filter(x => x.hits === best).sort((x, y) => y.score - x.score).slice(0, max);
}
