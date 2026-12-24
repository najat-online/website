import { html, css } from '../lib/lit.js';
import { I18nElement } from '../lib/i18n.js';
import { base, icon } from '../lib/ui.js';
import { store, saveProgress } from '../lib/store.js';
import { t } from '../lib/guide.js';

// Suhur and iftar: the time left until Fajr (the end of the suhur) and until Maghrib (the iftar), from the
// prayer times /mawaqit-as-salat/ keeps for today on the device, then the Sunnah of the suhur. Hadiths checked in /api/hadith.
const GUIDE = {
    sections: [
        {
            id: 'blessing', icon: 'bakery_dining', title: t('A blessed meal', 'أكلة مباركة', 'Un repas béni'),
            blocks: [
                { hadith: { text: t('“Take the suhur, for in the suhur there is blessing.”', '«تَسَحَّرُوا فَإِنَّ فِي السَّحُورِ بَرَكَةً».', '« Prenez le souhour, car il y a dans le souhour une bénédiction. »'),
                    ref: t('Bukhari 1923 (Anas)', 'البخاري ١٩٢٣ (أنس)', 'Boukhari 1923 (Anas)') } },
                { hadith: { text: t('“The difference between our fasting and that of the People of the Book is the meal of suhur.”', '«فَصْلُ مَا بَيْنَ صِيَامِنَا وَصِيَامِ أَهْلِ الْكِتَابِ أَكْلَةُ السَّحَرِ».', '« Ce qui distingue notre jeûne de celui des gens du Livre, c’est le repas du souhour. »'),
                    ref: t('Muslim 1096 (ʿAmr ibn al-ʿAs)', 'مسلم ١٠٩٦ (عمرو بن العاص)', 'Mouslim 1096 (ʿAmr ibn al-ʿAs)') } }
            ]
        },
        {
            id: 'late', icon: 'schedule', title: t('Late, close to dawn', 'متأخرًا قرب الفجر', 'Tard, près de l’aube'),
            blocks: [
                { hadith: { text: t('Zayd ibn Thabit: “We took the suhur with the Prophet ﷺ, then he stood for the prayer.” He was asked how long was between them: “About fifty verses.”', 'قال زيد بن ثابت: تسحّرنا مع النبي ﷺ ثم قام إلى الصلاة، قيل: كم كان بين الأذان والسحور؟ قال: «قَدْرُ خَمْسِينَ آيَةً».', 'Zayd ibn Thabit : « Nous avons pris le souhour avec le Prophète ﷺ, puis il s’est levé pour la prière. » Combien entre les deux ? « Environ cinquante versets. »'),
                    ref: t('Bukhari 1921', 'البخاري ١٩٢١', 'Boukhari 1921') } },
                { list: [
                    t('Eat until the adhan of Fajr; the “imsak” ten minutes before is a precaution, not a rule.', 'كُل حتى أذان الفجر، و«الإمساك» قبله بعشر دقائق احتياط لا حكم.', 'Mangez jusqu’à l’adhan du Fajr ; l’« imsak » dix minutes avant est une précaution, pas une règle.'),
                    t('Even a sip of water or a date is a suhur: “How good a suhur for the believer are dates” (Abu Dawud 2345).', 'ولو جرعة ماء أو تمرة: «نِعْمَ سَحُورُ الْمُؤْمِنِ التَّمْرُ» (أبو داود ٢٣٤٥).', 'Même une gorgée d’eau ou une datte est un souhour : « Quel bon souhour pour le croyant que les dattes » (Abou Daoud 2345).'),
                    t('Make the intention for the day’s fast in your heart.', 'انوِ صيام اليوم بقلبك.', 'Formulez dans votre cœur l’intention du jeûne du jour.')
                ] }
            ]
        },
        {
            id: 'sahar', icon: 'nights_stay', title: t('The time of sahar', 'وقت السحر', 'L’heure du sahar'),
            blocks: [
                { verse: [51, 17, 18] },
                { list: [
                    t('The suhur falls in the last third of the night, when Allah descends and asks who is calling Him: pray two rakʿas and make duʿa before eating.', 'السحور في الثلث الأخير حين ينزل الله ويقول من يدعوني: صلِّ ركعتين وادعُ قبل الطعام.', 'Le souhour tombe au dernier tiers de la nuit, quand Allah descend et demande qui L’invoque : priez deux rakʿas et invoquez avant de manger.'),
                    t('Ask forgiveness: “and those who seek forgiveness before dawn” (3:17).', 'استغفر: ﴿وَالْمُسْتَغْفِرِينَ بِالْأَسْحَارِ﴾ (آل عمران ١٧).', 'Demandez pardon : « et ceux qui implorent le pardon avant l’aube » (3:17).'),
                    t('Wake your family for it, gently.', 'أيقظ أهلك له برفق.', 'Réveillez votre famille pour lui, doucement.')
                ] },
                { links: [
                    { href: '/qiyam-al-layl/#tahajjud', icon: 'mode_night', label: t('Night prayer', 'قيام الليل', 'La prière de la nuit') },
                    { href: '/ramadan-was-siyam/#adab', icon: 'dark_mode', label: t('The etiquette of the fasting person', 'آداب الصائم', 'Les règles du jeûneur') },
                    { href: '/al-add-at-tanazuli-li-ramadan/', icon: 'nightlight', label: t('Ramadan', 'رمضان', 'Ramadan') }
                ] }
            ]
        }
    ]
};

const minutesOf = s => { const [h, m] = String(s || '').split(':').map(Number); return Number.isFinite(h) && Number.isFinite(m) ? h * 60 + m : null; };

export class SuhurApp extends I18nElement {
    static properties = { now: { state: true } };

    static strings = {
        en: { lead: 'The time left for the suhur and until the iftar, from your prayer times for today.', suhurEnds: 'The suhur ends at Fajr', iftarAt: 'Iftar at Maghrib', left: '{h} h {m} min left', leftM: '{m} min left', over: 'The suhur is over: fasting until Maghrib', done: 'The iftar has come — may Allah accept', setTimes: 'Open the prayer times once to set your city: the countdowns follow it.', openPrayer: 'Prayer times', tomorrow: 'tomorrow' },
        ar: { lead: 'الوقت الباقي للسحور وحتى الإفطار، من مواقيت صلاتك لهذا اليوم.', suhurEnds: 'ينتهي السحور بأذان الفجر', iftarAt: 'الإفطار عند المغرب', left: 'بقي {h} س و{m} د', leftM: 'بقي {m} دقيقة', over: 'انتهى السحور: صيام حتى المغرب', done: 'حان الإفطار، تقبّل الله', setTimes: 'افتح مواقيت الصلاة مرة لتحديد مدينتك، وتتبعها العدّادات.', openPrayer: 'مواقيت الصلاة', tomorrow: 'غدًا' },
        fr: { lead: 'Le temps qui reste pour le souhour et jusqu’à l’iftar, d’après vos horaires de prière du jour.', suhurEnds: 'Le souhour s’arrête au Fajr', iftarAt: 'Iftar au Maghrib', left: 'encore {h} h {m} min', leftM: 'encore {m} min', over: 'Le souhour est fini : jeûne jusqu’au Maghrib', done: 'L’iftar est arrivé — qu’Allah accepte', setTimes: 'Ouvrez une fois les horaires de prière pour choisir votre ville : les comptes à rebours la suivent.', openPrayer: 'Horaires de prière', tomorrow: 'demain' }
    };

    static styles = [base, css`
        :host { display: block; min-height: 100vh; --c: var(--app-color, #6a3d8f); }
        main { max-width: var(--bb-page, 760px); margin: 0 auto; padding: 18px var(--bb-gutter) var(--bb-page-end); display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; }
        .clocks { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 12px; }
        .clock { padding: 18px; display: grid; gap: 6px; justify-items: start; }
        .clock .icon { color: var(--ct); font-size: 28px; }
        .clock small { color: var(--bb-muted); }
        .clock b { font-size: 2rem; font-variant-numeric: tabular-nums; }
        .clock .left { font-weight: 600; color: var(--ct); }
        .clock.next { box-shadow: inset 0 0 0 2px var(--c); }
        .set { padding: 16px; display: grid; gap: 10px; justify-items: start; }
    `];

    constructor() {
        super();
        this.now = new Date();
    }

    connectedCallback() {
        super.connectedCallback();
        this._tick = setInterval(() => (this.now = new Date()), 30000);
        saveProgress('suhur', { ar: 'السحور والإفطار', en: 'Suhur and iftar', fr: 'Souhour et iftar' });
    }

    disconnectedCallback() {
        clearInterval(this._tick);
        super.disconnectedCallback();
    }

    left(target) {
        const nowM = this.now.getHours() * 60 + this.now.getMinutes();
        let d = target - nowM;
        if (d < 0) d += 24 * 60;
        const h = Math.floor(d / 60), m = d % 60;
        return h ? this.t('left', { h: this.num(h), m: this.num(m) }) : this.t('leftM', { m: this.num(m) });
    }

    render() {
        const cache = store.get('prayer.cache');
        const tm = cache && cache.day === this.now.toDateString() ? cache.timings : null;
        const fajr = minutesOf(tm?.Fajr), maghrib = minutesOf(tm?.Maghrib);
        const nowM = this.now.getHours() * 60 + this.now.getMinutes();
        const fasting = fajr !== null && maghrib !== null && nowM >= fajr && nowM < maghrib;
        return html`
            <bb-app-bar app="suhur"></bb-app-bar>
            <main>
                <p class="intro">${this.t('lead')}</p>
                ${tm && fajr !== null && maghrib !== null ? html`
                    <div class="clocks">
                        <section class="clock card ${fasting ? '' : 'next'}">
                            ${icon('bakery_dining')}<small>${this.t('suhurEnds')}${nowM >= fajr ? ` · ${this.t('tomorrow')}` : ''}</small>
                            <b>${this.digitsIn(tm.Fajr)}</b>
                            <span class="left">${fasting ? this.t('over') : this.left(fajr)}</span>
                        </section>
                        <section class="clock card ${fasting ? 'next' : ''}">
                            ${icon('restaurant')}<small>${this.t('iftarAt')}</small>
                            <b>${this.digitsIn(tm.Maghrib)}</b>
                            <span class="left">${fasting ? this.left(maghrib) : nowM >= maghrib ? this.t('done') : this.left(maghrib)}</span>
                        </section>
                    </div>` : html`
                    <section class="set card">
                        <span>${this.t('setTimes')}</span>
                        <a class="btn" href="/mawaqit-as-salat/">${this.t('openPrayer')}</a>
                    </section>`}
                <bb-guide .doc=${GUIDE} key="suhur"></bb-guide>
            </main>`;
    }
}

customElements.get('suhur-app') || customElements.define('suhur-app', SuhurApp);
