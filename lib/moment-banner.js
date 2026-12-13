import { html, css } from './lit.js';
import { I18nElement, pick } from './i18n.js';
import { base, icon } from './ui.js';
import { store } from './store.js';
import { moments } from './now.js';
import { currentWeather } from './weather.js';

// <bb-moment-banner>: on the pages of duʿa, a small card at the bottom when a moment of duʿa is on now — the
// quarter hour after an adhan (the duʿa of al-wasila), rain, or great heat where you are (lib/now.js,
// lib/weather.js). It can be closed; it stays closed for that moment of that day ("bb.banner.closed").
const t3 = (en, ar, fr) => ({ en, ar, fr });
const SAY = {
    adhan: {
        text: t3('«اللَّهُمَّ رَبَّ هَذِهِ الدَّعْوَةِ التَّامَّةِ، وَالصَّلَاةِ الْقَائِمَةِ، آتِ مُحَمَّدًا الْوَسِيلَةَ وَالْفَضِيلَةَ، وَابْعَثْهُ مَقَامًا مَحْمُودًا الَّذِي وَعَدْتَهُ» — then duʿa until the iqama.',
            '«اللَّهُمَّ رَبَّ هَذِهِ الدَّعْوَةِ التَّامَّةِ، وَالصَّلَاةِ الْقَائِمَةِ، آتِ مُحَمَّدًا الْوَسِيلَةَ وَالْفَضِيلَةَ، وَابْعَثْهُ مَقَامًا مَحْمُودًا الَّذِي وَعَدْتَهُ»، ثم ادعُ إلى الإقامة.',
            '«اللَّهُمَّ رَبَّ هَذِهِ الدَّعْوَةِ التَّامَّةِ، وَالصَّلَاةِ الْقَائِمَةِ، آتِ مُحَمَّدًا الْوَسِيلَةَ وَالْفَضِيلَةَ، وَابْعَثْهُ مَقَامًا مَحْمُودًا الَّذِي وَعَدْتَهُ» — puis invoquez jusqu’à l’iqama.'),
        ref: t3('Bukhari 614', 'البخاري ٦١٤', 'Boukhari 614'), href: '/adhkar-al-adhan/'
    },
    rain: {
        text: t3('«اللَّهُمَّ صَيِّبًا نَافِعًا» — and ask for what you need: it is a time of mercy.', '«اللَّهُمَّ صَيِّبًا نَافِعًا»، وسل حاجتك: فهو وقت رحمة.', '«اللَّهُمَّ صَيِّبًا نَافِعًا» — et demandez ce dont vous avez besoin : c’est un moment de miséricorde.'),
        ref: t3('Bukhari 1032', 'البخاري ١٠٣٢', 'Boukhari 1032'), href: '/at-tadhkirat/'
    },
    heat: {
        text: t3('“When the heat is intense, pray when it is cooler” — Dhuhr a little later, within its time.', '«إِذَا اشْتَدَّ الْحَرُّ فَأَبْرِدُوا بِالصَّلَاةِ»: أخّر الظهر قليلًا في وقتها.', '« Quand la chaleur est intense, priez quand il fait plus frais » — le Dhohr un peu plus tard, dans son temps.'),
        ref: t3('Bukhari 536', 'البخاري ٥٣٦', 'Boukhari 536'), href: '/salat-adh-dhuhr/'
    }
};

export class MomentBanner extends I18nElement {
    static properties = { now: { state: true }, closed: { state: true } };

    static strings = {
        en: { open: 'Open', close: 'Close', mine: 'My duʿa list' },
        ar: { open: 'افتح', close: 'إغلاق', mine: 'دعواتي' },
        fr: { open: 'Ouvrir', close: 'Fermer', mine: 'Mes invocations' }
    };

    static styles = [base, css`
        :host { position: fixed; inset-inline: 12px; bottom: calc(12px + env(safe-area-inset-bottom)); z-index: 40; display: flex; justify-content: center; pointer-events: none; }
        .b { pointer-events: auto; width: min(100%, 560px); display: grid; grid-template-columns: auto minmax(0, 1fr) auto; gap: 10px; align-items: start;
            padding: 12px 14px; border-radius: var(--bb-radius); color: #fff; box-shadow: 0 10px 30px rgba(0, 0, 0, .25);
            background: linear-gradient(135deg, var(--c), color-mix(in srgb, var(--c) 55%, #0b2a3a)); animation: up .3s ease-out; }
        @keyframes up { from { transform: translateY(20px); opacity: 0; } }
        .b > .icon { font-size: 26px; margin-top: 2px; }
        b { display: block; line-height: 1.5; }
        p { margin: 4px 0 0; line-height: 1.8; font-size: .92rem; }
        small { opacity: .8; font-size: .78rem; }
        a { color: #fff; font-weight: 700; font-size: .85rem; }
        button { border: 0; background: rgba(255, 255, 255, .16); color: #fff; border-radius: 50%; width: 32px; height: 32px; display: grid; place-items: center; cursor: pointer; }
        @media (prefers-reduced-motion: reduce) { .b { animation: none; } }
    `];

    constructor() {
        super();
        this.now = new Date();
        this.closed = store.get('banner.closed', []);
    }

    connectedCallback() {
        super.connectedCallback();
        currentWeather().then(() => this.requestUpdate());
        this._t = setInterval(() => { this.now = new Date(); }, 60000);
    }

    disconnectedCallback() {
        clearInterval(this._t);
        super.disconnectedCallback();
    }

    key(id) {
        return `${this.now.toDateString()}|${id}|${id === 'adhan' ? this.now.getHours() : ''}`;
    }

    close(id) {
        this.closed = [...this.closed.filter(k => k.startsWith(this.now.toDateString())), this.key(id)];
        store.set('banner.closed', this.closed);
    }

    render() {
        const m = moments(this.now).find(x => SAY[x.id] && x.active && !this.closed.includes(this.key(x.id)));
        if (!m) return '';
        const s = SAY[m.id];
        const color = { adhan: '#2f7a6b', rain: '#2f6f8f', heat: '#b4542f' }[m.id];
        return html`<div class="b" role="status" style="--c:${color}">
            ${icon(m.icon)}
            <span><b>${pick(m.label, this.lang)}</b><p>${pick(s.text, this.lang)}</p>
                <small>${this.digitsIn(pick(s.ref, this.lang))}</small> · <a href=${s.href}>${this.t('open')}</a>${m.id === 'heat' ? '' : html` · <a href="/daawati/">${this.t('mine')}</a>`}</span>
            <button @click=${() => this.close(m.id)} title=${this.t('close')} aria-label=${this.t('close')}>${icon('close')}</button>
        </div>`;
    }
}

customElements.get('bb-moment-banner') || customElements.define('bb-moment-banner', MomentBanner);
