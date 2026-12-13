import { html, css } from '../lib/lit.js';
import { I18nElement, pick } from '../lib/i18n.js';
import { base, icon } from '../lib/ui.js';
import { kit } from '../lib/kit.js';
import { store } from '../lib/store.js';

// <rounds-counter>: counts the seven rounds of tawaf or of saʿi with one big button, so the mind stays on the
// remembrance and not on the number. Each round says where it starts and ends, and what is sunnah in it.
// Saved on the device as it goes, so a closed page loses nothing ("bb.rounds" = { mode, n, at }); a count older than
// six hours starts again.
const KEY = 'rounds';
const t3 = (en, ar, fr) => ({ en, ar, fr });
const TAWAF_NOTE = [
    t3('From the Black Stone: touch it, or point to it, and say «اللَّهُ أَكْبَرُ». Men walk briskly (ramal) in the first three rounds of the arrival tawaf.',
        'من الحجر الأسود: استلمه أو أشر إليه وقل «اللَّهُ أَكْبَرُ». ويرمُل الرجل في الأشواط الثلاثة الأولى من طواف القدوم.',
        'Depuis la Pierre noire : touche-la ou désigne-la, et dis «اللَّهُ أَكْبَرُ». Les hommes pressent le pas (ramal) aux trois premiers tours du tawaf d’arrivée.'),
    t3('Between the Yemeni corner and the Black Stone: «رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ».',
        'بين الركن اليماني والحجر الأسود: «رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ».',
        'Entre le coin yéménite et la Pierre noire : «رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ».')
];
const MODES = {
    tawaf: { icon: 'cached', name: t3('Tawaf', 'الطواف', 'Tawaf'),
        round: n => t3(`Round ${n}: from the Black Stone back to it.`, `الشوط ${n}: من الحجر الأسود إليه.`, `Tour ${n} : de la Pierre noire jusqu’à elle.`),
        end: t3('Seven rounds done. Pray two rakʿas behind the Station of Ibrahim if you can, or anywhere in the mosque.', 'تمّت سبعة أشواط. صلِّ ركعتين خلف مقام إبراهيم إن تيسّر، أو في أي مكان من المسجد.', 'Sept tours faits. Prie deux rakʿas derrière la Station d’Ibrahim si tu peux, ou ailleurs dans la mosquée.') },
    sai: { icon: 'swap_horiz', name: t3('Saʿi', 'السعي', 'Saʿy'),
        round: n => n % 2 ? t3(`Round ${n}: from as-Safa to al-Marwa.`, `الشوط ${n}: من الصفا إلى المروة.`, `Tour ${n} : d’as-Safa à al-Marwa.`)
            : t3(`Round ${n}: from al-Marwa to as-Safa.`, `الشوط ${n}: من المروة إلى الصفا.`, `Tour ${n} : d’al-Marwa à as-Safa.`),
        end: t3('Seven rounds done, ending at al-Marwa. For ʿumra: shave or shorten the hair, and you are out of ihram.', 'تمّت سبعة أشواط، آخرها عند المروة. وفي العمرة: احلق أو قصّر، وقد حللت من إحرامك.', 'Sept tours faits, le dernier à al-Marwa. Pour la ʿomra : rase ou raccourcis les cheveux, et tu sors de l’ihram.') }
};
const SAI_NOTE = t3('On as-Safa and al-Marwa: face the Kaʿba, say takbir and tahlil and make duʿa. Between the two green lights men hurry.',
    'على الصفا والمروة: استقبل الكعبة، وكبّر وهلّل وادعُ. وبين العلمين الأخضرين يسعى الرجل سعيًا شديدًا.',
    'Sur as-Safa et al-Marwa : tourne-toi vers la Kaʿba, fais takbir et tahlil, et invoque. Entre les deux lumières vertes, les hommes pressent le pas.');

export class RoundsCounter extends I18nElement {
    static properties = { mode: { state: true }, n: { state: true } };

    static strings = {
        en: { tap: 'Round done', undo: 'Undo', reset: 'Start again', of7: 'of 7', doubt: 'In doubt between two numbers? Take the smaller, and complete from there.', free: 'There is no set duʿa for each round: remember Allah and ask Him in your own words.', rounds: 'Rounds' },
        ar: { tap: 'أتممت شوطًا', undo: 'تراجع', reset: 'ابدأ من جديد', of7: 'من ٧', doubt: 'إن شككت بين عددين فخذ بالأقل، وأتمّ عليه.', free: 'ليس لكل شوط دعاء مخصوص: اذكر الله وادعُه بما شئت.', rounds: 'الأشواط' },
        fr: { tap: 'Tour terminé', undo: 'Annuler', reset: 'Recommencer', of7: 'sur 7', doubt: 'Un doute entre deux nombres ? Prends le plus petit, et complète à partir de là.', free: 'Il n’y a pas d’invocation fixée pour chaque tour : invoque Allah avec tes propres mots.', rounds: 'Tours' }
    };

    static styles = [base, kit, css`
        :host { --c: var(--app-color, #8a6d3b); }
        .big { width: min(100%, 280px); aspect-ratio: 1; margin: 6px auto; border-radius: 50%; border: 0; cursor: pointer; color: #fff; font: inherit;
            display: grid; place-content: center; gap: 4px; justify-items: center; touch-action: manipulation; user-select: none;
            background: radial-gradient(circle at 35% 30%, color-mix(in srgb, var(--c) 70%, #fff), var(--c) 70%); box-shadow: 0 10px 30px color-mix(in srgb, var(--c) 35%, transparent); }
        .big:active { transform: scale(.98); }
        .big b { font-size: 4.5rem; line-height: 1; font-variant-numeric: tabular-nums; }
        .big span { font-size: .95rem; opacity: .9; }
        .big[disabled] { opacity: .55; cursor: default; }
        .dots { display: flex; justify-content: center; gap: 8px; }
        .dots i { width: 14px; height: 14px; border-radius: 50%; background: var(--bb-surface-2); border: 1px solid var(--bb-border); }
        .dots i.on { background: var(--c); border-color: var(--c); }
        .where { text-align: center; font-weight: 700; margin: 0; }
        .row { display: flex; justify-content: center; gap: 8px; flex-wrap: wrap; }
        .seg { justify-self: center; min-width: 220px; }
        .seg button { flex: 1; white-space: nowrap; }
    `];

    constructor() {
        super();
        const s = store.get(KEY, null);
        const fresh = s && Date.now() - s.at < 6 * 3600000;
        this.mode = s?.mode || 'tawaf';
        this.n = fresh ? s.n : 0;
    }

    save() { store.set(KEY, { mode: this.mode, n: this.n, at: Date.now() }); }

    step(d) {
        this.n = Math.max(0, Math.min(7, this.n + d));
        this.save();
        navigator.vibrate?.(this.n === 7 ? [80, 60, 80] : 30);
    }

    render() {
        const m = MODES[this.mode], done = this.n >= 7;
        return html`<div class="card panel">
            <div class="seg" role="group" aria-label=${this.t('rounds')}>
                ${Object.entries(MODES).map(([k, x]) => html`<button aria-pressed=${this.mode === k} @click=${() => { if (this.mode !== k) { this.mode = k; this.n = 0; this.save(); } }}>${pick(x.name, this.lang)}</button>`)}
            </div>
            <p class="where" aria-live="polite">${done ? pick(m.end, this.lang) : pick(m.round(this.num(this.n + 1)), this.lang)}</p>
            <button class="big" ?disabled=${done} @click=${() => this.step(1)} aria-label=${this.t('tap')}>
                <b>${this.num(this.n)}</b><span>${this.t('of7')}</span><span>${done ? icon('check_circle') : this.t('tap')}</span>
            </button>
            <div class="dots" aria-hidden="true">${[1, 2, 3, 4, 5, 6, 7].map(k => html`<i class=${k <= this.n ? 'on' : ''}></i>`)}</div>
            <div class="row">
                <button class="btn ghost" ?disabled=${!this.n} @click=${() => this.step(-1)}>${icon('undo')}${this.t('undo')}</button>
                <button class="btn ghost" ?disabled=${!this.n} @click=${() => { this.n = 0; this.save(); }}>${icon('restart_alt')}${this.t('reset')}</button>
            </div>
            ${this.mode === 'tawaf' ? TAWAF_NOTE.map(x => html`<p class="tint">${pick(x, this.lang)}</p>`) : html`<p class="tint">${pick(SAI_NOTE, this.lang)}</p>`}
            <p class="note">${this.t('free')} ${this.t('doubt')}</p>
        </div>`;
    }
}

customElements.get('rounds-counter') || customElements.define('rounds-counter', RoundsCounter);
