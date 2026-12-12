import { html, css } from '../lib/lit.js';
import { I18nElement, pick } from '../lib/i18n.js';
import { base } from '../lib/ui.js';
import { store, saveProgress } from '../lib/store.js';
import { t } from '../lib/guide.js';
import { calcStyles } from '../lib/calc.js';

// Missed prayers (qada): a rough count from the month you became accountable to the month you began
// praying regularly, less the excused days, times how often you missed; then how long it takes at a pace.
const MISSED = { rarely: 0.8, sometimes: 0.5, often: 0.2 };
const S = {
    intro: t('An honest estimate is enough: Allah asks what you can. Count, start, and keep going.', 'يكفيك تقدير صادق، والله لا يكلّف نفساً إلا وسعها. احسب، وابدأ، وداوم.', 'Une estimation honnête suffit : Allah ne demande que ce que vous pouvez. Comptez, commencez, persévérez.'),
    from: t('Became accountable (puberty, about age 15)', 'بلغتُ (البلوغ، نحو ١٥ سنة)', 'Devenu responsable (puberté, vers 15 ans)'),
    to: t('Began praying regularly', 'بدأتُ المحافظة على الصلاة', 'Prière régulière depuis'),
    prayed: t('In between, I prayed', 'وبينهما كنتُ أصلي', 'Entre les deux, je priais'),
    rarely: t('Rarely', 'نادراً', 'Rarement'), sometimes: t('Sometimes', 'أحياناً', 'Parfois'), often: t('Often', 'غالباً', 'Souvent'),
    excused: t('Excused days each month (period)', 'أيام العذر كل شهر (الحيض)', 'Jours d’excuse par mois (règles)'),
    witr: t('Include Witr (wajib for the Hanafi school)', 'احسب الوتر (واجب عند الحنفية)', 'Inclure le Witr (obligatoire chez les hanafites)'),
    pace: t('Extra days of prayers made up each day', 'أيام تقضيها مع كل يوم', 'Jours rattrapés chaque jour'),
    days: t('Days missed, about', 'أيام فائتة تقريباً', 'Jours manqués, environ'),
    total: t('Prayers to make up', 'صلوات للقضاء', 'Prières à rattraper'),
    time: t('Time to finish', 'مدة الإتمام', 'Durée'),
    months: t('months', 'شهراً', 'mois'), years: t('years', 'سنة', 'ans'),
    save: t('Your answers stay on this device.', 'تُحفظ إجاباتك على جهازك فقط.', 'Vos réponses restent sur cet appareil.')
};

const GUIDE = {
    sections: [{
        id: 'rules', icon: 'menu_book', title: t('What scholars say', 'أقوال العلماء', 'Ce que disent les savants'),
        blocks: [
            { hadith: { text: t('“Whoever forgets a prayer or sleeps through it, its expiation is to pray it when he remembers.”', '«مَنْ نَسِيَ صَلَاةً أَوْ نَامَ عَنْهَا فَكَفَّارَتُهَا أَنْ يُصَلِّيَهَا إِذَا ذَكَرَهَا».', '« Qui oublie une prière ou dort pendant son heure, son expiation est de la prier quand il s’en souvient. »'), ref: t('Muslim 684 (Anas)', 'مسلم ٦٨٤ (أنس)', 'Mouslim 684 (Anas)') } },
            { list: [
                t('The four schools agree that prayers left, even on purpose, are made up, with sincere repentance. Ibn Hazm and Ibn Taymiyya held that one who left them on purpose repents and prays many voluntary prayers instead.', 'اتفقت المذاهب الأربعة على قضاء الفوائت ولو تُركت عمداً مع التوبة. ورأى ابن حزم وابن تيمية أن العامد يتوب ويُكثر من النوافل.', 'Les quatre écoles s’accordent : les prières délaissées, même exprès, se rattrapent, avec un repentir sincère. Ibn Hazm et Ibn Taymiyya disaient que celui qui les a délaissées exprès se repent et multiplie les prières surérogatoires.'),
                t('When the number is unknown, pray until you are fairly sure none is left.', 'إن جهلت العدد فاقضِ حتى يغلب على ظنك براءة ذمتك.', 'Si le nombre est inconnu, priez jusqu’à être raisonnablement sûr qu’il n’en reste aucune.'),
                t('Make them up at any time, even after ʿAsr and Fajr; Fajr is two rakʿas, and a missed travel prayer stays shortened.', 'تُقضى في كل وقت ولو بعد العصر والفجر، والفجر ركعتان، وفائتة السفر تُقضى مقصورة.', 'Rattrapez à tout moment, même après ʿAsr et Fajr ; Fajr fait deux rakʿas, et une prière manquée en voyage reste raccourcie.'),
                t('A woman does not make up the prayers of her period or postpartum (Muslim 335).', 'لا تقضي الحائض والنفساء صلاة أيام العذر (مسلم ٣٣٥).', 'La femme ne rattrape pas les prières de ses règles ou lochies (Mouslim 335).'),
                t('Keep a steady pace you can hold: one day of prayers with each day is a common start.', 'داوم على قدر تطيقه، وأن تقضي يوماً مع كل يوم بداية حسنة.', 'Gardez un rythme tenable : une journée de prières avec chaque journée est un bon début.')] },
            { links: [{ href: '/taallum-as-salat/', icon: 'accessibility_new', label: t('How to pray', 'كيفية الصلاة', 'Comment prier') }, { href: '/hasibat-al-fidya/', icon: 'rice_bowl', label: t('Fidya calculator', 'حاسبة الفدية', 'Calculateur de fidya') }] }
        ]
    }]
};

const KEY = 'qada';

export class QadaApp extends I18nElement {
    static properties = { vals: { state: true } };
    static styles = [base, calcStyles, css`:host { --c: #2f6f5a; }`];

    constructor() {
        super();
        this.vals = { from: '', to: new Date().toISOString().slice(0, 7), prayed: 'sometimes', excused: 0, witr: false, pace: 1, ...(store.get(KEY) || {}) };
    }
    connectedCallback() { super.connectedCallback(); saveProgress('qada', { ar: 'حاسبة قضاء الصلوات', en: 'Missed prayers calculator', fr: 'Calculateur des prières manquées' }); }
    set(k, val) { this.vals = { ...this.vals, [k]: val }; store.set(KEY, this.vals); }

    calc() {
        const { from, to, prayed, excused, witr, pace } = this.vals;
        if (!from || !to) return null;
        const months = (+to.slice(0, 4) - +from.slice(0, 4)) * 12 + (+to.slice(5) - +from.slice(5));
        if (months <= 0) return null;
        const ex = Math.min(15, Math.max(0, Number(String(excused).replace(/[٠-٩]/g, x => '٠١٢٣٤٥٦٧٨٩'.indexOf(x))) || 0));
        let days = Math.max(0, (months * 30.44 - months * ex) * MISSED[prayed]);
        days = days > 100 ? Math.round(days / 5) * 5 : Math.round(days);
        const total = days * (witr ? 6 : 5);
        const need = days / (Number(pace) || 1) / 30.44;
        return { days, total, need };
    }

    render() {
        const p = o => pick(o), v = this.vals, r = this.calc();
        const n = x => this.num(x);
        const dur = r && (r.need >= 12 ? `${n(Math.round(r.need / 1.2) / 10)} ${p(S.years)}` : `${n(Math.ceil(r.need))} ${p(S.months)}`);
        return html`
            <bb-app-bar app="qada"></bb-app-bar>
            <main>
                <p class="intro">${p(S.intro)}</p>
                <section class="card form">
                    <div class="pair">
                        <label class="field"><span>${p(S.from)}</span><input type="month" .value=${v.from} @change=${e => this.set('from', e.target.value)}></label>
                        <label class="field"><span>${p(S.to)}</span><input type="month" .value=${v.to} @change=${e => this.set('to', e.target.value)}></label>
                    </div>
                    <div class="pair">
                        <label class="field"><span>${p(S.prayed)}</span><select @change=${e => this.set('prayed', e.target.value)}>
                            ${Object.keys(MISSED).map(k => html`<option value=${k} ?selected=${v.prayed === k}>${p(S[k])}</option>`)}</select></label>
                        <label class="field"><span>${p(S.excused)}</span><input type="number" min="0" max="15" .value=${String(v.excused)} @input=${e => this.set('excused', e.target.value)}></label>
                    </div>
                    <label class="field"><span>${p(S.pace)}</span><select @change=${e => this.set('pace', Number(e.target.value))}>
                        ${[1, 2, 3, 5].map(k => html`<option value=${k} ?selected=${v.pace === k}>${k}</option>`)}</select></label>
                    <label class="check"><input type="checkbox" .checked=${v.witr} @change=${e => this.set('witr', e.target.checked)}><span>${p(S.witr)}</span></label>
                </section>
                ${r ? html`<section class="card result">
                    <div class="line"><span>${p(S.days)}</span><b>${n(r.days)}</b></div>
                    <div class="line"><span>${p(S.total)}</span><b class="due">${n(r.total)}</b></div>
                    <div class="line"><span>${p(S.time)}</span><b>${dur}</b></div>
                    <p class="note">${p(S.save)}</p>
                </section>` : ''}
                <bb-guide .doc=${GUIDE} key="qada"></bb-guide>
            </main>`;
    }
}

customElements.get('qada-app') || customElements.define('qada-app', QadaApp);
