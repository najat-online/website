import { toast } from './ui.js';
import { common } from './i18n.js';

const tr = key => common[document.documentElement.lang]?.[key] ?? common.en[key];

/** Strip markup coming from content files (e.g. <br>) for clipboard/share. */
export function plain(text) {
    const div = document.createElement('div');
    div.innerHTML = String(text).replace(/<br\s*\/?>/gi, '\n');
    return div.textContent.replace(/\n{3,}/g, '\n\n').trim();
}

function legacyCopy(text) {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.cssText = 'position:fixed;top:-1000px;opacity:0';
    document.body.appendChild(area);
    area.select();
    document.execCommand('copy');
    area.remove();
}

export async function copyText(text, message = tr('copied')) {
    try {
        if (window.isSecureContext && navigator.clipboard?.writeText) {
            await navigator.clipboard.writeText(text);
        } else {
            legacyCopy(text);
        }
        toast(message, 'check');
        return true;
    } catch (err) {
        try {
            legacyCopy(text);
            toast(message, 'check');
            return true;
        } catch {
            console.error('Copy failed:', err);
            return false;
        }
    }
}

/**
 * Share with the native sheet when available; otherwise copy text + link.
 * The URL defaults to the current location, which always encodes the
 * reader's position, so the recipient lands on the same passage.
 */
export async function shareContent({ title = document.title, text = '', url = location.href } = {}) {
    if (navigator.share) {
        try {
            await navigator.share({ title, text, url });
            return 'shared';
        } catch (err) {
            if (err?.name === 'AbortError') return 'cancelled';
        }
    }
    await copyText(text ? `${text}\n\n${url}` : url, tr('linkCopied'));
    return 'copied';
}
