import { store } from './store.js';
import { toast } from './ui.js';
import { common } from './i18n.js';

/*
 * Saved items ("bb.saved"), kept on this device and listed on the profile page: a verse, a hadith,
 * a dhikr… Each item has a link back to where it was saved, so the profile can open it again.
 *   { url, app, title, text, ref, at }   — url is the key: saving the same place twice replaces it.
 * Pages listen to "bb-saved" on window to refresh their save buttons.
 */
const KEY = 'saved';
const MAX = 500;
const tr = key => common[document.documentElement.lang]?.[key] ?? common.en[key];

export const here = () => location.pathname + location.search;

export function savedItems() {
    return store.get(KEY, []);
}

export function isSaved(url = here()) {
    return savedItems().some(s => s.url === url);
}

function write(list) {
    store.set(KEY, list.slice(0, MAX));
    window.dispatchEvent(new CustomEvent('bb-saved'));
}

/** Save or unsave a place. `title`, `text` and `ref` are plain strings shown on the profile. */
export function toggleSaved({ url = here(), app = '', title = '', text = '', ref = '' } = {}) {
    const list = savedItems();
    const i = list.findIndex(s => s.url === url);
    if (i >= 0) {
        list.splice(i, 1);
        write(list);
        toast(tr('unsaved'), 'bookmark_remove');
        return false;
    }
    list.unshift({ url, app, title: title.slice(0, 120), text: String(text).slice(0, 400), ref: ref.slice(0, 120), at: Date.now() });
    write(list);
    toast(tr('saved'), 'bookmark_added');
    return true;
}

export function removeSaved(url) {
    write(savedItems().filter(s => s.url !== url));
}
