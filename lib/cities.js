// Offline city search over /api/geo/cities.json (GeoNames, 15,000+ people).
import { fetchJson } from './net.js';

let loaded;

/** All cities, largest first: { name, ar, fr, country, lat, lng, zone, population, keys }. */
export function loadCities() {
    loaded ??= fetchJson('/api/geo/cities.json').then(({ zones, cities }) =>
        cities.map(([name, ascii, ar, fr, local, country, lat, lng, zone, population]) => ({
            name, ar, fr, country, lat, lng, zone: zones[zone], population,
            keys: [name, ascii, ar, fr, local].filter(Boolean).map(fold)
        })));
    return loaded;
}

/** City name in a language (English name when there is none). */
export function cityName(city, lang) {
    return (lang === 'ar' && city.ar) || (lang === 'fr' && city.fr) || city.name;
}

/** Lower case without accents or Arabic diacritics, unified alef/ya/ta marbuta. */
export function fold(s) {
    return String(s).toLowerCase().normalize('NFD')
        .replace(/[̀-ًͯ-ٰٟ]/g, '')
        .replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
        .replace(/[-'’.]/g, ' ').replace(/\s+/g, ' ').trim();
}

const regionNames = {};
/** Country name in a language, from the browser (no data needed). */
export function countryName(code, lang) {
    try {
        regionNames[lang] ??= new Intl.DisplayNames([lang], { type: 'region' });
        return regionNames[lang].of(code) || code;
    } catch {
        return code;
    }
}

/** "City, Country" in a language. */
export function cityLabel(city, lang) {
    return `${cityName(city, lang)}${lang === 'ar' ? '، ' : ', '}${countryName(city.country, lang)}`;
}

/**
 * Cities matching "city" or "city, country" (country in ar/en/fr or ISO code).
 * Exact names first, then names starting with the query, then containing it.
 */
export async function searchCities(query, limit = 8) {
    const cities = await loadCities();
    const [place, country] = query.split(/[,،]/).map(fold);
    if (!place) return [];
    const inCountry = c => !country || fold(c.country) === country
        || ['ar', 'en', 'fr'].some(l => fold(countryName(c.country, l)).startsWith(country));
    const rank = c => {
        if (c.keys.includes(place)) return 0;
        if (c.keys.some(k => k.startsWith(place))) return 1;
        if (place.length > 2 && c.keys.some(k => k.includes(place))) return 2;
        return 9;
    };
    const found = [];
    for (const c of cities) {
        const r = rank(c);
        if (r < 9 && inCountry(c)) found.push([r, c]);
    }
    return found.sort((a, b) => a[0] - b[0]).slice(0, limit).map(([, c]) => c);
}

/** The closest city to a position, with its distance in km. */
export async function nearestCity(lat, lng) {
    const cities = await loadCities();
    const k = Math.cos((lat * Math.PI) / 180);
    let best, bestD = Infinity;
    for (const c of cities) {
        const d = (c.lat - lat) ** 2 + ((c.lng - lng) * k) ** 2;
        if (d < bestD) {
            bestD = d;
            best = c;
        }
    }
    return best && { ...best, km: Math.sqrt(bestD) * 111.2 };
}
