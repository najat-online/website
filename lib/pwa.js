// Offline and install (manifest.webmanifest, sw.js): every page registers the service worker, and keeps the
// browser's «install» offer so the settings sheet and the profile can show their own button for it.
let offer = null;
const listeners = new Set();

if (typeof window !== 'undefined') {
    if ('serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}));
    addEventListener('beforeinstallprompt', e => { e.preventDefault(); offer = e; listeners.forEach(f => f()); });
    addEventListener('appinstalled', () => { offer = null; listeners.forEach(f => f()); });
}

/** The browser can install the site now (Chrome, Edge, Android). Safari has no offer: see isIOS(). */
export const canInstall = () => !!offer;
export const onInstallChange = f => { listeners.add(f); return () => listeners.delete(f); };
/** Already opened as an installed app. */
export const installed = () => typeof matchMedia !== 'undefined' && (matchMedia('(display-mode: standalone)').matches || navigator.standalone === true);
export const isIOS = () => /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

export async function installApp() {
    if (!offer) return false;
    offer.prompt();
    const { outcome } = await offer.userChoice;
    offer = null;
    listeners.forEach(f => f());
    return outcome === 'accepted';
}

/**
 * Fill the cache ahead for offline use: each page in `pages` is opened in a hidden frame (so the service worker keeps
 * the page, its scripts and the data it loads), then each file in `files` is fetched. onStep(done, total) reports.
 */
export async function keepOffline(pages, files, onStep = () => {}) {
    if (!('serviceWorker' in navigator)) return false;
    await navigator.serviceWorker.ready;
    const total = pages.length + files.length;
    let done = 0;
    for (const url of pages) {
        await new Promise(resolve => {
            const f = document.createElement('iframe');
            f.style.cssText = 'position:fixed;width:390px;height:700px;left:-9999px;top:0;opacity:0;pointer-events:none';
            f.setAttribute('aria-hidden', 'true');
            f.src = url;
            const end = () => { f.remove(); resolve(); };
            f.onload = () => setTimeout(end, 2500);
            setTimeout(end, 15000);
            document.body.append(f);
        });
        onStep(++done, total);
    }
    // A few at a time: the Quran is 114 files per edition.
    for (let i = 0; i < files.length; i += 8) {
        await Promise.all(files.slice(i, i + 8).map(u => fetch(u).catch(() => {})));
        done = Math.min(total, done + 8);
        onStep(Math.min(done, total), total);
    }
    return true;
}
