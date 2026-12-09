import { store, getQuery } from './store.js';

export const KAABA = { lat: 21.422487, lng: 39.826206 };

const rad = d => (d * Math.PI) / 180;
const deg = r => (r * 180) / Math.PI;

/** Initial great-circle bearing from a point to the Kaaba, degrees clockwise from true north. */
export function qiblaBearing(lat, lng) {
    const φ1 = rad(lat), φ2 = rad(KAABA.lat), Δλ = rad(KAABA.lng - lng);
    const y = Math.sin(Δλ) * Math.cos(φ2);
    const x = Math.cos(φ1) * Math.sin(φ2) - Math.sin(φ1) * Math.cos(φ2) * Math.cos(Δλ);
    return (deg(Math.atan2(y, x)) + 360) % 360;
}

/** Haversine distance to the Kaaba in km. */
export function distanceToKaaba(lat, lng) {
    const R = 6371;
    const dφ = rad(KAABA.lat - lat), dλ = rad(KAABA.lng - lng);
    const a = Math.sin(dφ / 2) ** 2 + Math.cos(rad(lat)) * Math.cos(rad(KAABA.lat)) * Math.sin(dλ / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(a));
}

export function currentPosition() {
    return new Promise((resolve, reject) => {
        if (!navigator.geolocation) return reject(new Error('unsupported'));
        navigator.geolocation.getCurrentPosition(
            p => resolve({ lat: p.coords.latitude, lng: p.coords.longitude }),
            reject,
            { enableHighAccuracy: false, timeout: 15000, maximumAge: 600000 }
        );
    });
}

/** Location from the URL first (shared links), then the last one used. */
export function savedLocation() {
    const lat = parseFloat(getQuery('lat'));
    const lng = parseFloat(getQuery('lng'));
    if (!isNaN(lat) && !isNaN(lng)) return { lat, lng, label: getQuery('place') || '' };
    return store.get('geo.loc');
}

export function rememberLocation(loc) {
    store.set('geo.loc', loc);
}
