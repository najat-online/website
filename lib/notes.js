import { store } from './store.js';

// Reflections on verses (تدبّر), written in the Quran reader and listed in /daftar-at-tadabbur/. On this device (and in
// the profile's backup file): "bb.quran.notes" = { "2:255": { text, at: ms } }.
export const NOTES_KEY = 'quran.notes';
export const allNotes = () => store.get(NOTES_KEY, {});
export const getNote = (s, a) => allNotes()[`${s}:${a}`] || null;
export function setNote(s, a, text) {
    const all = allNotes(), k = `${s}:${a}`, t = String(text || '').trim();
    if (t) all[k] = { text: t, at: Date.now() }; else delete all[k];
    store.set(NOTES_KEY, all);
    dispatchEvent(new CustomEvent('bb-notes'));
}
