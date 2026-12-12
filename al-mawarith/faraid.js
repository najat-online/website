// Islamic inheritance (al-faraʾid): who inherits, who is blocked and each heir's share of the
// net estate, for the common heirs. Follows the majority (Sunni) rules: the fixed shares of
// 4:11, 4:12 and 4:176, the residue to the nearest male relative (Bukhari 6732), blocking
// (hijb), ʿawl when the shares exceed the estate and radd when they fall short with no
// residuary. Where the schools differ and it changes the result, `notes` says so; the
// grandfather is placed like the father (the view of Abu Bakr, followed by Abu Hanifa).
// Shares are exact fractions [numerator, denominator] of the net estate.

const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
const lcm = (a, b) => a / gcd(a, b) * b;
const frac = (n, d = 1) => {
    if (d < 0) { n = -n; d = -d; }
    const g = gcd(n, d) || 1;
    return [n / g, d / g];
};
const add = (a, b) => frac(a[0] * b[1] + b[0] * a[1], a[1] * b[1]);
const sub = (a, b) => add(a, [-b[0], b[1]]);
const mul = (a, b) => frac(a[0] * b[0], a[1] * b[1]);
const div = (a, b) => frac(a[0] * b[1], a[1] * b[0]);
const cmp = (a, b) => a[0] * b[1] - b[0] * a[1];
const ZERO = [0, 1];
const ONE = [1, 1];

export const value = f => f[0] / f[1];

/** The heirs the calculator asks about, in the order they are shown. */
export const HEIRS = ['husband', 'wife', 'son', 'daughter', 'grandson', 'granddaughter', 'father', 'mother',
    'grandfather', 'grandmotherF', 'grandmotherM', 'brother', 'sister', 'halfBrother', 'halfSister', 'maternal'];
/** Heirs that are one person (a checkbox); the others are counted. */
export const SINGLE = ['husband', 'father', 'mother', 'grandfather', 'grandmotherF', 'grandmotherM'];
export const MALE = ['husband', 'son', 'grandson', 'father', 'grandfather', 'brother', 'halfBrother'];

/**
 * Divide an estate. `c` maps each heir of HEIRS to how many survive (0 or 1 for SINGLE).
 * Returns { shares, blocked, awl, radd, remainder, base, notes }:
 *   shares:  [{ heir, count, total, each, how, fard }] — `how` names the rule used,
 *   blocked: [{ heir, by }],
 *   remainder: what no listed heir takes (to other relatives, or the public treasury),
 *   base: the common denominator of every person's share (the corrected base of the case).
 */
export function divide(c) {
    const n = k => Math.max(0, Math.floor(Number(c[k]) || 0));
    const out = { shares: [], blocked: [], awl: false, radd: false, remainder: ZERO, notes: [] };

    const maleDesc = n('son') > 0 || n('grandson') > 0;
    const femDesc = n('daughter') > 0 || n('granddaughter') > 0;
    const desc = maleDesc || femDesc;
    const siblings = n('brother') + n('sister') + n('halfBrother') + n('halfSister') + n('maternal');

    // Blocking (hijb).
    const blockedBy = {};
    const block = (heir, by) => { if (n(heir) && !blockedBy[heir]) blockedBy[heir] = by; };
    if (n('son')) { block('grandson', 'son'); block('granddaughter', 'son'); }
    if (n('daughter') >= 2 && !n('grandson')) block('granddaughter', 'daughters');
    if (n('father')) { block('grandfather', 'father'); block('grandmotherF', 'father'); }
    if (n('mother')) { block('grandmotherF', 'mother'); block('grandmotherM', 'mother'); }
    for (const sib of ['brother', 'sister', 'halfBrother', 'halfSister']) {
        if (n('son')) block(sib, 'son');
        else if (n('grandson')) block(sib, 'grandson');
        else if (n('father')) block(sib, 'father');
        else if (n('grandfather') && !blockedBy.grandfather) block(sib, 'grandfather');
    }
    if (n('son')) block('maternal', 'son');
    else if (n('grandson')) block('maternal', 'grandson');
    else if (n('daughter')) block('maternal', 'daughter');
    else if (n('granddaughter') && !blockedBy.granddaughter) block('maternal', 'granddaughter');
    else if (n('father')) block('maternal', 'father');
    else if (n('grandfather') && !blockedBy.grandfather) block('maternal', 'grandfather');
    if (n('brother')) { block('halfBrother', 'brother'); block('halfSister', 'brother'); }
    const has = k => n(k) > 0 && !blockedBy[k];
    // A full sister with daughters (and no brother) takes the residue, like a brother would ("with others").
    const sisterWithDaughters = has('sister') && !has('brother') && femDesc;
    if (sisterWithDaughters) { block('halfBrother', 'sister'); block('halfSister', 'sister'); }
    if (n('sister') >= 2 && !has('brother') && !n('halfBrother') && !femDesc) block('halfSister', 'sisters');
    if (['brother', 'sister', 'halfBrother', 'halfSister'].some(s => blockedBy[s] === 'grandfather')) out.notes.push('grandfather');

    // Fixed shares (furud).
    const fixed = [];
    const give = (heir, f, how) => fixed.push({ heir, count: n(heir), fard: f, how });
    if (n('husband')) give('husband', desc ? frac(1, 4) : frac(1, 2), desc ? 'quarterWithChildren' : 'halfNoChildren');
    if (n('wife')) give('wife', desc ? frac(1, 8) : frac(1, 4), desc ? 'eighthWithChildren' : 'quarterNoChildren');
    const spouse = fixed.length ? fixed[0].fard : ZERO;
    if (n('mother')) {
        if (desc) give('mother', frac(1, 6), 'sixthWithChildren');
        else if (siblings >= 2) give('mother', frac(1, 6), 'sixthWithSiblings');
        else if (spouse[0] && n('father')) give('mother', mul(frac(1, 3), sub(ONE, spouse)), 'thirdOfRest');
        else give('mother', frac(1, 3), 'third');
    }
    for (const parent of ['father', 'grandfather']) {
        if (has(parent) && desc) give(parent, frac(1, 6), maleDesc ? 'sixthWithSon' : 'sixthPlusRest');
    }
    const grandmothers = ['grandmotherF', 'grandmotherM'].filter(has);
    for (const g of grandmothers) give(g, frac(1, 6 * grandmothers.length), grandmothers.length > 1 ? 'sixthShared' : 'sixth');
    if (has('daughter') && !n('son')) give('daughter', n('daughter') === 1 ? frac(1, 2) : frac(2, 3), n('daughter') === 1 ? 'half' : 'twoThirds');
    if (has('granddaughter') && !n('grandson')) {
        if (!n('daughter')) give('granddaughter', n('granddaughter') === 1 ? frac(1, 2) : frac(2, 3), n('granddaughter') === 1 ? 'half' : 'twoThirds');
        else give('granddaughter', frac(1, 6), 'completeTwoThirds');
    }
    if (has('sister') && !has('brother') && !sisterWithDaughters) give('sister', n('sister') === 1 ? frac(1, 2) : frac(2, 3), n('sister') === 1 ? 'half' : 'twoThirds');
    if (has('halfSister') && !has('halfBrother') && !femDesc) {
        if (!n('sister')) give('halfSister', n('halfSister') === 1 ? frac(1, 2) : frac(2, 3), n('halfSister') === 1 ? 'half' : 'twoThirds');
        else if (n('sister') === 1 && !blockedBy.sister) give('halfSister', frac(1, 6), 'completeTwoThirds');
    }
    if (has('maternal')) give('maternal', n('maternal') === 1 ? frac(1, 6) : frac(1, 3), n('maternal') === 1 ? 'sixth' : 'thirdShared');

    // The residuary ('asaba): the nearest group takes what the fixed shares leave.
    let residuary = null;
    if (n('son')) residuary = { males: 'son', females: has('daughter') ? 'daughter' : null, how: 'children' };
    else if (has('grandson')) residuary = { males: 'grandson', females: has('granddaughter') ? 'granddaughter' : null, how: 'children' };
    else if (has('father')) residuary = { males: 'father', how: femDesc ? 'restAfterDaughters' : 'rest' };
    else if (has('grandfather')) residuary = { males: 'grandfather', how: femDesc ? 'restAfterDaughters' : 'rest' };
    else if (has('brother')) residuary = { males: 'brother', females: has('sister') ? 'sister' : null, how: 'siblings' };
    else if (sisterWithDaughters) residuary = { females: 'sister', how: 'withDaughters' };
    else if (has('halfBrother')) residuary = { males: 'halfBrother', females: has('halfSister') ? 'halfSister' : null, how: 'siblings' };
    else if (has('halfSister') && femDesc) residuary = { females: 'halfSister', how: 'withDaughters' };

    let total = fixed.reduce((s, f) => add(s, f.fard), ZERO);
    if (cmp(total, ONE) > 0) {
        // ʿAwl: the shares exceed the whole, so each is reduced in proportion.
        out.awl = true;
        for (const f of fixed) f.share = div(f.fard, total);
        total = ONE;
    } else {
        for (const f of fixed) f.share = f.fard;
    }
    let rest = sub(ONE, total);

    const residual = [];
    if (residuary) {
        const males = residuary.males ? n(residuary.males) : 0;
        const females = residuary.females ? n(residuary.females) : 0;
        const units = 2 * males + females;
        if (males) residual.push({ heir: residuary.males, count: males, share: frac(rest[0] * 2 * males, rest[1] * units), how: residuary.how });
        if (females) residual.push({ heir: residuary.females, count: females, share: frac(rest[0] * females, rest[1] * units), how: males ? 'halfOfMale' : residuary.how });
        // al-Mushtaraka: full brothers left with nothing while the maternal siblings take a third;
        // Malik and al-Shafiʿi let them share that third, Abu Hanifa and Ahmad do not (as here).
        if (n('husband') && (n('mother') || grandmothers.length) && n('maternal') >= 2 && has('maternal')
            && residuary.males === 'brother' && cmp(rest, ZERO) === 0) out.notes.push('mushtaraka');
        rest = ZERO;
    } else if (rest[0] > 0) {
        // Radd: no residuary, so the surplus goes back to the sharers other than the spouses, in proportion.
        const back = fixed.filter(f => f.heir !== 'husband' && f.heir !== 'wife');
        if (back.length) {
            out.radd = true;
            const spouseShare = fixed.filter(f => !back.includes(f)).reduce((s, f) => add(s, f.share), ZERO);
            const weight = back.reduce((s, f) => add(s, f.fard), ZERO);
            for (const f of back) f.share = mul(sub(ONE, spouseShare), div(f.fard, weight));
            rest = ZERO;
        } else if (fixed.length) {
            // Only a spouse: most later scholars return the rest to the spouse when no relative inherits.
            out.radd = true;
            out.notes.push('raddSpouse');
            fixed[0].share = ONE;
            rest = ZERO;
        }
    }
    out.remainder = rest;

    // Merge each heir's fixed and residual parts (a father with daughters takes both).
    const byHeir = new Map();
    for (const f of [...fixed, ...residual]) {
        const cur = byHeir.get(f.heir);
        if (cur) {
            cur.total = add(cur.total, f.share);
            cur.how = 'sixthPlusRest';
        } else {
            byHeir.set(f.heir, { heir: f.heir, count: f.count, total: f.share, fard: f.fard || null, how: f.how });
        }
    }
    out.shares = HEIRS.filter(h => byHeir.has(h)).map(h => {
        const s = byHeir.get(h);
        return { ...s, each: frac(s.total[0], s.total[1] * s.count) };
    });
    out.blocked = HEIRS.filter(h => blockedBy[h]).map(h => ({ heir: h, by: blockedBy[h] }));
    out.base = out.shares.reduce((b, s) => lcm(b, s.each[1]), 1);
    return out;
}
