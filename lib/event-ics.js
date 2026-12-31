import { BRAND } from './brand.js';

const DAY = 864e5;
const ymd = d => d.toISOString().slice(0, 10).replace(/-/g, '');
const esc = x => x.replace(/[\\,;]/g, m => '\\' + m).replace(/\n/g, '\\n');

/** Lines folded at 75 octets (RFC 5545), never inside a character. */
function fold(line) {
    const enc = new TextEncoder(), out = [];
    let cur = '';
    for (const ch of line) {
        if (enc.encode(cur + ch).length > (out.length ? 74 : 75)) { out.push(cur); cur = ''; }
        cur += ch;
    }
    out.push(cur);
    return out.join('\r\n ');
}

/**
 * The text of an .ics file: all-day entries [{ id, start, end, title, text }] (UTC midnights, `end` the last day),
 * each with a reminder at 20:00 the evening before.
 */
export function icsText(entries) {
    const stamp = new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z';
    const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', `PRODID:-//${BRAND.en}//Events//EN`, 'CALSCALE:GREGORIAN'];
    for (const e of entries) {
        lines.push('BEGIN:VEVENT', `UID:event-${e.id}-${ymd(e.start)}@${BRAND.domain}`, `DTSTAMP:${stamp}`,
            `DTSTART;VALUE=DATE:${ymd(e.start)}`, `DTEND;VALUE=DATE:${ymd(new Date(e.end.getTime() + DAY))}`,
            `SUMMARY:${esc(e.title)}`, `DESCRIPTION:${esc(e.text)}`, 'TRANSP:TRANSPARENT',
            'BEGIN:VALARM', 'ACTION:DISPLAY', 'TRIGGER:-PT4H', `DESCRIPTION:${esc(e.title)}`, 'END:VALARM', 'END:VEVENT');
    }
    lines.push('END:VCALENDAR');
    return lines.map(fold).join('\r\n') + '\r\n';
}

/** Saves the entries as an .ics file, which the phone or the computer opens in its calendar. */
export function saveIcs(name, entries) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([icsText(entries)], { type: 'text/calendar' }));
    a.download = `${name}.ics`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 60000);
}
