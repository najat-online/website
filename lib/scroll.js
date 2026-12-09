// Scroll position across pages, loaded by every app through ui.js.
// - A page opened from a link starts at the top.
// - Going back (the browser's button or the app bar's arrow) returns to where the reader was:
//   positions are kept per address for the tab's session and restored once the content is tall enough.
const KEY = 'bb.scroll';
const BACK = 'bb.back';
const here = () => location.pathname + location.search;

const read = () => {
    try { return JSON.parse(sessionStorage.getItem(KEY)) || {}; } catch { return {}; }
};
const write = all => {
    try { sessionStorage.setItem(KEY, JSON.stringify(all)); } catch { /* storage unavailable */ }
};

function save() {
    const all = read();
    if (scrollY > 0) all[here()] = Math.round(scrollY);
    else delete all[here()];
    const keys = Object.keys(all);
    if (keys.length > 60) delete all[keys[0]];
    write(all);
}

/** Before following a back link to `url`: ask that page to restore its position. */
export function markBack(url) {
    try { sessionStorage.setItem(BACK, new URL(url, location.href).pathname + new URL(url, location.href).search); } catch { /* ignore */ }
}

/** The page's content changed to another view (list → item): start it at the top. */
export function toTop() {
    restoring = false;
    scrollTo({ top: 0, behavior: 'instant' });
}

let restoring = false;

function restore() {
    const nav = performance.getEntriesByType?.('navigation')[0];
    let back = nav?.type === 'back_forward';
    try {
        if (sessionStorage.getItem(BACK) === here()) back = true;
        sessionStorage.removeItem(BACK);
    } catch { /* ignore */ }
    const y = back ? read()[here()] : 0;
    if (!y) return;
    // The apps draw their content after loading data: try again while the page grows.
    restoring = true;
    const until = performance.now() + 4000;
    const step = () => {
        if (!restoring) return;
        if (document.documentElement.scrollHeight - innerHeight >= y - 2) {
            scrollTo({ top: y, behavior: 'instant' });
            if (Math.abs(scrollY - y) < 3) { restoring = false; return; }
        }
        if (performance.now() < until) requestAnimationFrame(step);
        else restoring = false;
    };
    step();
}

if (!window.__bbScroll) {
    window.__bbScroll = true;
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    let t = 0;
    addEventListener('scroll', () => { clearTimeout(t); t = setTimeout(save, 150); }, { passive: true });
    addEventListener('pagehide', save);
    // A touch, wheel or key by the reader stops a pending restore.
    for (const ev of ['wheel', 'touchstart', 'keydown']) addEventListener(ev, () => (restoring = false), { passive: true });
    addEventListener('pageshow', e => { if (e.persisted) restore(); });
    restore();
}
