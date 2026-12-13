import { html, css } from '../lib/lit.js';
import { I18nElement } from '../lib/i18n.js';
import { base, icon } from '../lib/ui.js';
import { store, saveProgress, logActivity, countOwnActivity } from '../lib/store.js';
import { copyText, shareContent } from '../lib/share.js';
import { shareImage } from '../lib/share-image.js';
import '../lib/verse-modal.js';
import '../lib/verse-quote.js';
import { hijri, utcDay } from '../lib/hijri.js';

// The takbir of the two Eids: the words reported from Ibn Masʿud, with a counter, when to say it for
// each Eid, and the longer wording al-Shafiʿi mentions. The times follow what most scholars hold.
const TAKBIR = 'اللهُ أَكْبَرُ، اللهُ أَكْبَرُ، لَا إِلَهَ إِلَّا اللهُ، وَاللهُ أَكْبَرُ، اللهُ أَكْبَرُ، وَلِلَّهِ الْحَمْدُ';
const LATIN = 'Allāhu akbar, Allāhu akbar, lā ilāha illā-llāh, wa-llāhu akbar, Allāhu akbar, wa li-llāhi-l-ḥamd';
const SHAFII = 'اللهُ أكبرُ كبيرًا، والحمدُ للهِ كثيرًا، وسُبحانَ اللهِ بُكرةً وأصيلًا، لا إلهَ إلا اللهُ، ولا نعبدُ إلا إيّاه، مخلصينَ له الدِّينَ ولو كرهَ الكافرون، لا إلهَ إلا اللهُ وحدَه، صدقَ وعدَه، ونصرَ عبدَه، وهزمَ الأحزابَ وحدَه، لا إلهَ إلا اللهُ واللهُ أكبرُ';


export class EidApp extends I18nElement {
    static properties = { count: { state: true } };

    static strings = {
        en: {
            title: 'Eid takbir', lead: 'Said aloud on the way to the Eid prayer, at the mosque, and through the days of Tashriq.',
            meaning: 'Allah is the Greatest, Allah is the Greatest; there is no god but Allah. Allah is the Greatest, Allah is the Greatest, and all praise belongs to Allah.',
            tap: 'Tap to count', reset: 'Reset', now: 'These are days of takbir', nowFitr: 'The night and morning of Eid al-Fitr: say the takbir until the prayer.',
            nowAdha: 'The days of Dhu al-Hijja: say the takbir until the end of the days of Tashriq.',
            when: 'When to say it', fitr: 'Eid al-Fitr', fitrWhen: 'From sunset on the last day of Ramadan until the Eid prayer begins.',
            adha: 'Eid al-Adha', adhaWhen: 'Freely from the start of Dhu al-Hijja; and after the prayers from the dawn of the day of ʿArafah until the last day of Tashriq (13 Dhu al-Hijja), for those not on Hajj — as most scholars hold.',
            longer: 'A longer wording', shafii: 'Al-Shafiʿi said that if one adds the following, it is good:',
            tip: 'Say it aloud — men raise their voices — on the way to the Eid prayer, in the mosque and during the days of Tashriq.',
            source: 'Source', sourceText: 'The wording is reported from Ibn Masʿud, may Allah be pleased with him, with an authentic chain; narrated by Ibn Abi Shayba in al-Musannaf.',
            copied: 'Copied'
        },
        ar: {
            title: 'تكبيرات العيد', lead: 'يُجهر بها في الطريق إلى صلاة العيد وفي المسجد وطوال أيام التشريق.',
            meaning: '', tap: 'اضغط للعدّ', reset: 'تصفير', now: 'هذه أيام التكبير', nowFitr: 'ليلة عيد الفطر وصبيحته: كبّر حتى تُقام الصلاة.',
            nowAdha: 'أيام ذي الحجة: كبّر حتى آخر أيام التشريق.',
            when: 'متى يُقال', fitr: 'عيد الفطر', fitrWhen: 'من غروب شمس آخر يوم من رمضان حتى تبدأ صلاة العيد.',
            adha: 'عيد الأضحى', adhaWhen: 'مطلقًا من أول ذي الحجة، ومقيّدًا بعد الصلوات من فجر يوم عرفة إلى آخر أيام التشريق (١٣ ذي الحجة) لغير الحاج، على قول أكثر العلماء.',
            longer: 'صيغة أطول', shafii: 'قال الشافعي: إن زاد فقال:',
            tip: 'اجهر بالتكبير — ويرفع الرجال أصواتهم — في طريقك إلى صلاة العيد وفي المسجد وطوال أيام التشريق.',
            source: 'المصدر', sourceText: 'ثابت عن ابن مسعود رضي الله عنه، رواه ابن أبي شيبة في المصنّف.',
            copied: 'تم النسخ'
        },
        fr: {
            title: 'Takbir de l’Aïd', lead: 'Dit à voix haute en allant à la prière de l’Aïd, à la mosquée et pendant les jours de Tachriq.',
            meaning: 'Allah est le plus Grand, Allah est le plus Grand ; il n’y a de dieu qu’Allah. Allah est le plus Grand, Allah est le plus Grand, et à Allah la louange.',
            tap: 'Touchez pour compter', reset: 'Remettre à zéro', now: 'Ce sont des jours de takbir', nowFitr: 'La nuit et le matin de l’Aïd al-Fitr : dites le takbir jusqu’à la prière.',
            nowAdha: 'Les jours de Dhou al-Hijja : dites le takbir jusqu’à la fin des jours de Tachriq.',
            when: 'Quand le dire', fitr: 'Aïd al-Fitr', fitrWhen: 'Du coucher du soleil du dernier jour du Ramadan jusqu’au début de la prière de l’Aïd.',
            adha: 'Aïd al-Adha', adhaWhen: 'Librement dès le début de Dhou al-Hijja ; et après les prières, de l’aube du jour d’ʿArafat jusqu’au dernier jour de Tachriq (13 Dhou al-Hijja), pour qui ne fait pas le Hajj — selon la plupart des savants.',
            longer: 'Une formule plus longue', shafii: 'Ach-Chafiʿi a dit que si l’on ajoute ceci, c’est bien :',
            tip: 'Dites-le à voix haute — les hommes élèvent la voix — en allant à la prière de l’Aïd, à la mosquée et pendant les jours de Tachriq.',
            source: 'Source', sourceText: 'La formule est rapportée d’Ibn Masʿoud, qu’Allah l’agrée, avec une chaîne authentique ; rapportée par Ibn Abi Chayba dans al-Mousannaf.',
            copied: 'Copié'
        }
    };

    static styles = [base, css`
        :host { display: block; min-height: 100vh; --c: #913660;
            background: radial-gradient(120% 50% at 50% 0%, color-mix(in srgb, var(--c) 12%, transparent), transparent 70%); }
        main { max-width: var(--bb-page, 760px); margin: 0 auto; padding: 18px var(--bb-gutter) var(--bb-page-end); display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; }
        .now { display: flex; gap: 10px; align-items: center; padding: 12px 16px; border-radius: var(--bb-radius); color: #fff;
            background: linear-gradient(135deg, var(--c), color-mix(in srgb, var(--c) 60%, var(--bb-accent))); }
        .now b { display: block; }
        .takbir { padding: 22px 18px; display: grid; gap: 12px; text-align: center; }
        .takbir .ar { font-family: var(--bb-font-quran); font-size: clamp(1.6rem, 6.5vw, 2.2rem); line-height: 2.1; direction: rtl; }
        .takbir .latin { font-style: italic; line-height: 1.7; }
        .takbir .meaning { color: var(--bb-muted); line-height: 1.7; }
        .counter { display: grid; justify-items: center; gap: 8px; }
        .tap { width: 150px; height: 150px; border-radius: 50%; border: 0; cursor: pointer; color: #fff; font-size: 2.6rem; font-weight: 700;
            background: radial-gradient(circle at 30% 30%, color-mix(in srgb, var(--c) 70%, #fff), var(--c)); box-shadow: var(--bb-shadow);
            font-variant-numeric: tabular-nums; transition: transform .1s; }
        .tap:active { transform: scale(.96); }
        .counter small { color: var(--bb-muted); }
        .tools { display: flex; justify-content: center; gap: 6px; flex-wrap: wrap; }
        h2 { font-size: var(--bb-h2, 1.05rem); }
        .when { display: grid; gap: 10px; }
        .when .card { padding: 14px 16px; display: grid; gap: 6px; border-inline-start: 4px solid var(--c); }
        .when p, .note { line-height: 1.8; }
        details.card { padding: 14px 16px; }
        details summary { cursor: pointer; font-weight: 600; }
        details .ar { font-family: var(--bb-font-ar); font-size: 1.15rem; line-height: 2.1; margin-top: 10px; direction: rtl; }
        details small { color: var(--bb-muted); }
        .note { color: var(--bb-muted); font-size: .92rem; }
        .tip { display: flex; gap: 10px; padding: 12px 16px; line-height: 1.8; }
        .tip .icon { color: var(--bb-accent); }
    `];

    constructor() {
        super();
        this.count = store.get('eid.count', 0);
        countOwnActivity('eid');
    }

    connectedCallback() {
        super.connectedCallback();
        saveProgress('eid', { ar: 'تكبيرات العيد', en: 'Eid takbir', fr: 'Takbir de l’Aïd' });
    }

    tapOnce() {
        this.count += 1;
        store.set('eid.count', this.count);
        logActivity('eid', 1, { label: { ar: 'تكبيرات العيد', en: 'Eid takbir', fr: 'Takbir de l’Aïd' } });
        navigator.vibrate?.(8);
    }

    get season() {
        const h = hijri(utcDay());
        if ((h.m === 9 && h.d >= 29) || (h.m === 10 && h.d === 1)) return 'nowFitr';
        if (h.m === 12 && h.d <= 13) return 'nowAdha';
        return '';
    }

    get plain() {
        const lines = [TAKBIR];
        if (this.lang !== 'ar') lines.push(LATIN, this.t('meaning'));
        return `${lines.join('\n')}\n\n${this.t('sourceText')}`;
    }

    render() {
        const season = this.season;
        return html`
            <bb-app-bar app="eid"></bb-app-bar>
            <main @open-verse=${e => this.renderRoot.querySelector('bb-verse-modal').open(e.detail.s, e.detail.from, e.detail.to)}>
                <p class="lead">${this.t('lead')}</p>
                ${season ? html`<div class="now">${icon('celebration')}<span><b>${this.t('now')}</b>${this.t(season)}</span></div>` : ''}
                <section class="takbir card">
                    <p class="ar" lang="ar">${TAKBIR}</p>
                    ${this.lang === 'ar' ? '' : html`<p class="latin">${LATIN}</p><p class="meaning">${this.t('meaning')}</p>`}
                </section>
                <div class="counter">
                    <button class="tap" @click=${() => this.tapOnce()} aria-label=${this.t('tap')}>${this.num(this.count)}</button>
                    <small>${this.t('tap')}</small>
                </div>
                <div class="tools">
                    <button class="btn ghost" @click=${() => copyText(this.plain)}>${icon('content_copy')}${this.t('copy')}</button>
                    <button class="btn ghost" @click=${() => shareImage({ text: TAKBIR, sub: this.lang === 'ar' ? '' : this.t('meaning'), ref: this.t('title') })}>${icon('image')}${this.t('image')}</button>
                    <button class="btn ghost" @click=${() => shareContent({ title: this.t('title'), text: this.plain })}>${icon('share')}${this.t('share')}</button>
                    <button class="btn ghost" ?disabled=${!this.count} @click=${() => { this.count = 0; store.set('eid.count', 0); }}>${icon('restart_alt')}${this.t('reset')}</button>
                </div>

                <h2>${this.t('when')}</h2>
                <div class="when">
                    <div class="card"><b>${this.t('fitr')}</b><p>${this.t('fitrWhen')}</p><bb-verse-quote s="2" from="185"></bb-verse-quote></div>
                    <div class="card"><b>${this.t('adha')}</b><p>${this.t('adhaWhen')}</p><bb-verse-quote s="2" from="203"></bb-verse-quote></div>
                </div>

                <details class="card">
                    <summary>${this.t('longer')}</summary>
                    <small>${this.t('shafii')}</small>
                    <p class="ar" lang="ar">${SHAFII}</p>
                </details>

                <p class="tip card">${icon('lightbulb')}<span>${this.t('tip')}</span></p>
                <p class="note"><b>${this.t('source')}:</b> ${this.t('sourceText')}</p>
            </main>
            <bb-verse-modal></bb-verse-modal>`;
    }
}

customElements.get('eid-app') || customElements.define('eid-app', EidApp);
