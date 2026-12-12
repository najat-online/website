// fetch JSON from the site's own static API (/api) with an in-memory cache.
const cache = new Map();

export function fetchJson(url) {
    if (cache.has(url)) return cache.get(url);
    const promise = fetch(url).then(res => {
        if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
        return res.json();
    });
    cache.set(url, promise);
    promise.catch(() => cache.delete(url));
    return promise;
}

/** Words in a text, ignoring markup. Used to size reading time. */
export function countWords(text = '') {
    return String(text).replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
}
