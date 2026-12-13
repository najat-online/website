import { html, css } from '../lib/lit.js';
import { I18nElement, pick } from '../lib/i18n.js';
import { base, icon, toast } from '../lib/ui.js';
import { kit } from '../lib/kit.js';
import { store } from '../lib/store.js';
import { prayerHours } from '../lib/salat-now.js';

// <adhan-now>: what to say now, between one adhan and its iqama. From the prayer times of /mawaqit-as-salat/ (or
// usual hours) and the minutes to the iqama you set for each prayer ("bb.adhan.iqama"): at the adhan, repeat it;
// after it, the salawat and the duʿa of al-wasila; until the iqama, duʿa that is not turned back; at the iqama,
// rows and the opening duʿa. Otherwise, the next adhan and how long until it. With notifications on
// ("bb.adhan.notify"), the browser reminds you at each adhan and two minutes before each iqama while the page is open.
const t3 = (en, ar, fr) => ({ en, ar, fr });
const PRAYERS = [
    ['fajr', t3('Fajr', 'الفجر', 'Fajr')], ['dhuhr', t3('Dhuhr', 'الظهر', 'Dhohr')], ['asr', t3('ʿAsr', 'العصر', 'ʿAsr')],
    ['maghrib', t3('Maghrib', 'المغرب', 'Maghrib')], ['isha', t3('ʿIsha', 'العشاء', 'ʿIcha')]
];
const IQAMA = { fajr: 20, dhuhr: 15, asr: 15, maghrib: 7, isha: 15 };

// The phases of the minutes after an adhan, with what to say in each.
const PHASES = {
    adhan: { icon: 'campaign', title: t3('The adhan: repeat after him', 'الأذان: ردّد معه', 'L’adhan : répétez après lui'),
        say: t3('Say what he says; at «حَيَّ عَلَى الصَّلَاةِ» and «حَيَّ عَلَى الْفَلَاحِ» say «لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ».', 'قل مثل ما يقول، وعند «حَيَّ عَلَى الصَّلَاةِ» و«حَيَّ عَلَى الْفَلَاحِ» قل: «لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ».', 'Dites ce qu’il dit ; à «حَيَّ عَلَى الصَّلَاةِ» et «حَيَّ عَلَى الْفَلَاحِ», dites «لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ».'),
        ref: t3('Muslim 384, 385', 'مسلم ٣٨٤، ٣٨٥', 'Mouslim 384, 385') },
    after: { icon: 'favorite', title: t3('After the adhan', 'بعد الأذان', 'Après l’adhan'),
        say: t3('Send blessings on the Prophet ﷺ, then: «اللَّهُمَّ رَبَّ هَذِهِ الدَّعْوَةِ التَّامَّةِ، وَالصَّلَاةِ الْقَائِمَةِ، آتِ مُحَمَّدًا الْوَسِيلَةَ وَالْفَضِيلَةَ، وَابْعَثْهُ مَقَامًا مَحْمُودًا الَّذِي وَعَدْتَهُ».', 'صلِّ على النبي ﷺ، ثم قل: «اللَّهُمَّ رَبَّ هَذِهِ الدَّعْوَةِ التَّامَّةِ، وَالصَّلَاةِ الْقَائِمَةِ، آتِ مُحَمَّدًا الْوَسِيلَةَ وَالْفَضِيلَةَ، وَابْعَثْهُ مَقَامًا مَحْمُودًا الَّذِي وَعَدْتَهُ».', 'Priez sur le Prophète ﷺ, puis : «اللَّهُمَّ رَبَّ هَذِهِ الدَّعْوَةِ التَّامَّةِ، وَالصَّلَاةِ الْقَائِمَةِ، آتِ مُحَمَّدًا الْوَسِيلَةَ وَالْفَضِيلَةَ، وَابْعَثْهُ مَقَامًا مَحْمُودًا الَّذِي وَعَدْتَهُ».'),
        ref: t3('Muslim 384, Bukhari 614', 'مسلم ٣٨٤، البخاري ٦١٤', 'Mouslim 384, Boukhari 614') },
    between: { icon: 'front_hand', title: t3('Until the iqama: make duʿa', 'إلى الإقامة: ادعُ', 'Jusqu’à l’iqama : invoquez'),
        say: t3('“The duʿa between the adhan and the iqama is not turned back.” Pray the Sunnah before it if it has one, then ask.', '«الدُّعَاءُ لَا يُرَدُّ بَيْنَ الْأَذَانِ وَالْإِقَامَةِ». صلِّ السنة القبلية إن كانت، ثم سل حاجتك.', '« L’invocation entre l’adhan et l’iqama n’est pas repoussée. » Priez la sunna d’avant s’il y en a une, puis demandez.'),
        ref: t3('Abu Dawud 521, Bukhari 624', 'أبو داود ٥٢١، البخاري ٦٢٤', 'Abou Daoud 521, Boukhari 624') },
    iqama: { icon: 'groups', title: t3('The iqama: stand and straighten the rows', 'الإقامة: قم وسوِّ الصف', 'L’iqama : levez-vous et alignez les rangs'),
        say: t3('Walk to it calmly, straighten the rows, then open the prayer: «سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ، وَتَبَارَكَ اسْمُكَ، وَتَعَالَى جَدُّكَ، وَلَا إِلَهَ غَيْرُكَ».', 'امشِ إليها بسكينة، وسوِّ الصف، ثم استفتح: «سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ، وَتَبَارَكَ اسْمُكَ، وَتَعَالَى جَدُّكَ، وَلَا إِلَهَ غَيْرُكَ».', 'Allez-y calmement, alignez les rangs, puis ouvrez la prière : «سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ، وَتَبَارَكَ اسْمُكَ، وَتَعَالَى جَدُّكَ، وَلَا إِلَهَ غَيْرُكَ».'),
        ref: t3('Bukhari 636, 723; Muslim 399', 'البخاري ٦٣٦، ٧٢٣؛ مسلم ٣٩٩', 'Boukhari 636, 723 ; Mouslim 399') }
};

const fix = h => ((h % 24) + 24) % 24;

export class AdhanNow extends I18nElement {
    static properties = { now: { state: true }, iqama: { state: true }, notify: { state: true } };

    static strings = {
        en: { now: 'Now', next: 'Next adhan: {p} at {t}', inT: 'in {t}', iqamaIn: 'Iqama of {p} in {t}', prepare: 'Prepare: wudu, and go early if you pray at the mosque.',
            iqamaAfter: 'Minutes from the adhan to the iqama', notifyOn: 'Remind me at the adhan and before the iqama', notifyOff: 'Reminders on',
            notifyNote: 'Your browser shows them while this page is open; nothing is sent anywhere.', denied: 'Notifications are blocked in your browser.',
            estimated: 'Usual hours: set your city in Prayer times for exact ones.', times: 'Prayer times', h: '{n} h', m: '{n} min',
            adhanNow: 'Adhan of {p}: repeat after him', iqamaSoon: 'The iqama of {p} in 2 minutes' },
        ar: { now: 'الآن', next: 'الأذان القادم: {p} الساعة {t}', inT: 'بعد {t}', iqamaIn: 'إقامة {p} بعد {t}', prepare: 'استعدّ: توضأ، وبكّر إن كنت تصلي في المسجد.',
            iqamaAfter: 'الدقائق بين الأذان والإقامة', notifyOn: 'ذكّرني عند الأذان وقبل الإقامة', notifyOff: 'التذكير مفعّل',
            notifyNote: 'يعرضه متصفحك ما دامت هذه الصفحة مفتوحة، ولا يُرسل شيء إلى أي جهة.', denied: 'التنبيهات محظورة في متصفحك.',
            estimated: 'أوقات تقريبية: اختر مدينتك في مواقيت الصلاة لتدقيقها.', times: 'مواقيت الصلاة',
            h: { one: 'ساعة', two: 'ساعتين', few: '{n} ساعات', many: '{n} ساعة' }, m: { one: 'دقيقة', two: 'دقيقتين', few: '{n} دقائق', many: '{n} دقيقة' },
            adhanNow: 'أذان {p}: ردّد معه', iqamaSoon: 'إقامة {p} بعد دقيقتين' },
        fr: { now: 'Maintenant', next: 'Prochain adhan : {p} à {t}', inT: 'dans {t}', iqamaIn: 'Iqama du {p} dans {t}', prepare: 'Préparez-vous : les ablutions, et partez tôt si vous priez à la mosquée.',
            iqamaAfter: 'Minutes entre l’adhan et l’iqama', notifyOn: 'Me rappeler à l’adhan et avant l’iqama', notifyOff: 'Rappels activés',
            notifyNote: 'Votre navigateur les affiche tant que cette page est ouverte ; rien n’est envoyé nulle part.', denied: 'Les notifications sont bloquées dans votre navigateur.',
            estimated: 'Heures habituelles : choisissez votre ville dans Horaires de prière pour des heures exactes.', times: 'Horaires de prière', h: '{n} h', m: '{n} min',
            adhanNow: 'Adhan du {p} : répétez après lui', iqamaSoon: 'L’iqama du {p} dans 2 minutes' }
    };

    static styles = [base, kit, css`
        :host { display: block; }
        .board { display: grid; gap: 12px; }
        .live { padding: 18px; display: grid; gap: 10px; color: #fff; border-radius: var(--bb-radius);
            background: linear-gradient(135deg, var(--c, #2f6a8f), color-mix(in srgb, var(--c, #2f6a8f) 55%, #0b2a3a)); }
        .live small { opacity: .85; font-weight: 600; text-transform: uppercase; letter-spacing: .03em; font-size: .75rem; }
        .live strong { font-size: 1.2rem; display: flex; align-items: center; gap: 8px; }
        .live p { margin: 0; line-height: 1.9; }
        .live .ref { opacity: .8; font-size: .82rem; }
        .live .cd { font-variant-numeric: tabular-nums; font-weight: 700; }
        .set { display: grid; gap: 8px; }
        .set h4 { margin: 0; font-size: .9rem; color: var(--bb-muted); }
        .rows { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 6px; }
        .row { display: grid; justify-items: center; gap: 2px; padding: 8px 4px; border: 1px solid var(--bb-border); border-radius: 12px; background: var(--bb-elevated); }
        .row b { font-size: 1.05rem; font-variant-numeric: tabular-nums; }
        .row small { font-size: .75rem; color: var(--bb-muted); }
        .row .pm { display: grid; grid-template-columns: 1fr 1fr; width: 100%; gap: 2px; }
        .row .pm button { min-height: 32px; padding: 0; border: 0; background: none; color: var(--bb-muted); font-size: 1.1rem; cursor: pointer; border-radius: 8px; }
        .row .pm button:hover { background: var(--bb-surface-2); color: var(--bb-text); }
        .note { color: var(--bb-muted); font-size: .85rem; line-height: 1.6; }
    `];

    constructor() {
        super();
        this.now = new Date();
        this.iqama = { ...IQAMA, ...store.get('adhan.iqama', {}) };
        this.notify = store.get('adhan.notify', false) && 'Notification' in window && Notification.permission === 'granted';
        this._sent = new Set();
    }

    connectedCallback() {
        super.connectedCallback();
        this._t = setInterval(() => { this.now = new Date(); this.remind(); }, 20000);
    }

    disconnectedCallback() {
        clearInterval(this._t);
        super.disconnectedCallback();
    }

    dur(min) {
        const h = Math.floor(min / 60), m = Math.round(min % 60);
        const parts = [h ? this.tn('h', h) : '', m || !h ? this.tn('m', m) : ''].filter(Boolean);
        return parts.join(this.lang === 'ar' ? ' و' : ' ');
    }

    clock(hour) {
        const d = new Date(this.now);
        const m = Math.round(fix(hour) * 60);
        d.setHours(Math.floor(m / 60) % 24, m % 60, 0, 0);
        return new Intl.DateTimeFormat(this.locale('gregory'), { hour: 'numeric', minute: '2-digit' }).format(d);
    }

    /** Where we are: the prayer whose adhan has gone and whose iqama is not long past, its phase and the minutes. */
    state() {
        const p = prayerHours(this.now);
        const hour = this.now.getHours() + this.now.getMinutes() / 60 + this.now.getSeconds() / 3600;
        for (const [id, name] of PRAYERS) {
            const since = (hour - p[id]) * 60, iq = this.iqama[id];
            if (since >= 0 && since < iq + 5) {
                const phase = since < 3 ? 'adhan' : since < 6 ? 'after' : since < iq - 1 ? 'between' : 'iqama';
                return { id, name, phase, toIqama: iq - since, p };
            }
        }
        const next = PRAYERS.map(([id, name]) => ({ id, name, wait: fix(p[id] - hour) * 60 })).sort((a, b) => a.wait - b.wait)[0];
        return { next, p };
    }

    remind() {
        if (!this.notify) return;
        const s = this.state();
        if (!s.phase) return;
        const day = this.now.toDateString();
        const send = (key, title, body) => {
            if (this._sent.has(key)) return;
            this._sent.add(key);
            try { new Notification(title, { body, icon: '/favicon.ico' }); } catch { /* ignore */ }
        };
        const name = pick(s.name, this.lang);
        if (s.phase === 'adhan') send(`${day}|${s.id}|adhan`, this.t('adhanNow', { p: name }), pick(PHASES.adhan.say, this.lang));
        if (s.toIqama <= 2 && s.toIqama > 0) send(`${day}|${s.id}|iqama`, this.t('iqamaSoon', { p: name }), pick(PHASES.iqama.say, this.lang));
    }

    async toggleNotify() {
        if (this.notify) { this.notify = false; store.set('adhan.notify', false); return; }
        if (!('Notification' in window)) return toast(this.t('denied'), 'notifications_off');
        this.notify = (await Notification.requestPermission()) === 'granted';
        store.set('adhan.notify', this.notify);
        if (!this.notify) toast(this.t('denied'), 'notifications_off');
    }

    setIqama(id, delta) {
        this.iqama = { ...this.iqama, [id]: Math.min(60, Math.max(1, this.iqama[id] + delta)) };
        store.set('adhan.iqama', this.iqama);
    }

    render() {
        const s = this.state();
        const ph = s.phase ? PHASES[s.phase] : null;
        return html`<div class="board">
            ${ph ? html`<section class="live">
                <small>${this.t('now')} · ${pick(s.name, this.lang)}</small>
                <strong>${icon(ph.icon)}${pick(ph.title, this.lang)}</strong>
                <p>${pick(ph.say, this.lang)}</p>
                <span class="ref">${this.digitsIn(pick(ph.ref, this.lang))}</span>
                ${s.toIqama > 0 ? html`<span class="cd">${icon('timer')} ${this.t('iqamaIn', { p: pick(s.name, this.lang), t: this.dur(Math.ceil(s.toIqama)) })}</span>` : ''}
            </section>` : html`<section class="live">
                <small>${this.t('now')}</small>
                <strong>${icon('schedule')}${this.t('next', { p: pick(s.next.name, this.lang), t: this.clock(s.p[s.next.id]) })}</strong>
                <span class="cd">${this.t('inT', { t: this.dur(Math.ceil(s.next.wait)) })}</span>
                <p>${this.t('prepare')}</p>
            </section>`}
            ${s.p.known ? '' : html`<p class="note">${this.t('estimated')} <a href="/mawaqit-as-salat/">${this.t('times')}</a></p>`}
            <div class="set">
                <h4>${this.t('iqamaAfter')}</h4>
                <div class="rows">${PRAYERS.map(([id, name]) => html`<div class="row">
                    <small>${pick(name, this.lang)}</small><b>${this.num(this.iqama[id])}</b>
                    <span class="pm"><button @click=${() => this.setIqama(id, -1)} aria-label="−">−</button><button @click=${() => this.setIqama(id, 1)} aria-label="+">+</button></span>
                </div>`)}</div>
                <button class="btn ${this.notify ? '' : 'ghost'}" style="justify-self:start" @click=${() => this.toggleNotify()}>${icon(this.notify ? 'notifications_active' : 'notifications')}${this.t(this.notify ? 'notifyOff' : 'notifyOn')}</button>
                <p class="note">${this.t('notifyNote')}</p>
            </div>
        </div>`;
    }
}

customElements.get('adhan-now') || customElements.define('adhan-now', AdhanNow);
