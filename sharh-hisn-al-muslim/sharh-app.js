import { html, css } from '../lib/lit.js';
import { I18nElement } from '../lib/i18n.js';
import { base, loadingView, errorView } from '../lib/ui.js';
import { fetchJson } from '../lib/net.js';
import { getQuery } from '../lib/store.js';
import '../hisn-al-muslim/hisn-app.js';

// The explanation of Hisn al-Muslim now lives in the Hisn app, beside each chapter's supplications
// (?view=sharh). This page only sends its links there: ?c= (chapter of the explanation) and ?n= (1-based
// screen in it) open the same text in the chapter it explains, at the same part.
export class SharhApp extends I18nElement {
    static properties = { error: { state: true } };
    static styles = [base, css`:host { display: block; min-height: 100vh; }`];

    connectedCallback() {
        super.connectedCallback();
        this.go();
    }

    async go() {
        this.error = false;
        try {
            const c = parseInt(getQuery('c'), 10);
            const n = parseInt(getQuery('n'), 10);
            if (isNaN(c)) return location.replace('/hisn-al-muslim/?ch=0');
            const hisn = document.createElement('hisn-app');
            hisn.map = await fetchJson('/api/hisn/sharh-map.json');
            await hisn.loadSharh();
            const [ch, e] = hisn.sharh.find(c, isNaN(n) ? 0 : n - 1);
            location.replace(`/hisn-al-muslim/?ch=${ch}${ch ? '&view=sharh' : ''}${e > 1 ? `&e=${e}` : ''}`);
        } catch (err) {
            console.error('Failed to open the explanation:', err);
            this.error = true;
        }
    }

    render() {
        return html`
            <bb-app-bar app="sharh" home-link="/hisn-al-muslim/"></bb-app-bar>
            ${this.error ? errorView(this.t.bind(this), () => this.go()) : loadingView(this.t.bind(this))}`;
    }
}

customElements.get('sharh-app') || customElements.define('sharh-app', SharhApp);
