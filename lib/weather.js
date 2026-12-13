import { store } from './store.js';
import { savedLocation } from './geo.js';

// The weather where you are, for the reminders that follow it (rain → its duʿas, great heat → Dhuhr when it cools).
// Only the place chosen in /mawaqit-as-salat/ is used, rounded to about 10 km, and only from the browser to
// Open-Meteo (free, no account, no key); nothing else leaves the device. Kept for 30 minutes ("bb.weather").
const TTL = 30 * 60000;
export const HOT = 35;   // °C: «great heat»

// WMO weather codes: drizzle, rain, freezing rain, showers, thunderstorm.
const RAIN = c => (c >= 51 && c <= 67) || (c >= 80 && c <= 82) || c >= 95;
const STORM = c => c >= 95 || c === 65 || c === 82;

/** { temp, rain, storm, at } for now, or null when there is no saved place or the service cannot be reached. */
export async function currentWeather() {
    const loc = savedLocation();
    if (!loc) return null;
    const lat = Math.round(loc.lat * 10) / 10, lng = Math.round(loc.lng * 10) / 10;
    const cached = store.get('weather');
    if (cached && cached.lat === lat && cached.lng === lng && Date.now() - cached.at < TTL) return cached;
    try {
        const r = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&current=temperature_2m,precipitation,weather_code`);
        if (!r.ok) return cached || null;
        const { current: c } = await r.json();
        const w = { lat, lng, at: Date.now(), temp: c.temperature_2m, rain: RAIN(c.weather_code) || c.precipitation > 0.1, storm: STORM(c.weather_code) };
        store.set('weather', w);
        return w;
    } catch {
        return cached || null;
    }
}
