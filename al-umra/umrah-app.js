import { HajjApp } from '../al-hajj/hajj-app.js';

// Umrah: the steps of Umrah with the talbiya, and what ihram forbids. The same page as Hajj (hajj/hajj-app.js)
// with its own tabs and its own place on the home page.
export class UmrahApp extends HajjApp {
    static app = 'umrah';
    static tabs = ['umrah', 'ihram'];
    static title = { ar: 'العمرة', en: 'Umrah', fr: 'ʿOmra' };
}

customElements.get('umrah-app') || customElements.define('umrah-app', UmrahApp);
