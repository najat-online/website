// The service worker: the site keeps working without a connection.
// Every page, script, font and data file the reader opens is kept in a cache, and the network always comes first:
// online, the reader gets the latest release as before; offline, the last copy kept is served instead. So nothing
// can go stale beyond the usual HTTP cache (no version to bump), and what was read once can be read again on a plane.
// The profile (/profile/#offline) can also fill the cache ahead: the Quran, the adhkar, Hisn al-Muslim, the tools.
// Audio (recitations, the radio) is not kept: it is large and served by other sites.
const CACHE = 'bb-site';

self.addEventListener('install', e => {
    self.skipWaiting();
    e.waitUntil(caches.open(CACHE).then(c => c.addAll(['/', '/lib/fonts.css', '/lib/reset.css', '/lib/theme.css', '/manifest.webmanifest'])).catch(() => {}));
});

self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', e => {
    const req = e.request;
    if (req.method !== 'GET') return;
    const url = new URL(req.url);
    if (url.origin !== location.origin || req.headers.has('range') || /\.(mp3|m4a|ogg|wav)$/i.test(url.pathname)) return;
    e.respondWith((async () => {
        const cache = await caches.open(CACHE);
        try {
            const res = await fetch(req);
            if (res.ok && res.type === 'basic') cache.put(stripSearch(url, req), res.clone());
            return res;
        } catch (err) {
            const hit = await cache.match(stripSearch(url, req)) || await cache.match(req, { ignoreSearch: true });
            if (hit) return hit;
            // A page never opened: the home page, from which the pages kept still open.
            if (req.mode === 'navigate') return (await cache.match('/')) || Response.error();
            throw err;
        }
    })());
});

/** A page is kept once whatever its query (?chapter=2&verse=5 is the same page as /al-quran-al-karim/). */
function stripSearch(url, req) {
    return req.mode === 'navigate' ? url.origin + url.pathname : req;
}
