import { html, css } from '../lib/lit.js';
import { I18nElement } from '../lib/i18n.js';
import { base, icon } from '../lib/ui.js';
import { kit } from '../lib/kit.js';
import { store } from '../lib/store.js';

// <wudu-steps>: wudu for children, one step at a time. A big picture of the step, what to do, and a button to tap
// for each washing (three times where the Sunnah is three: Bukhari 159). At the end, the duʿa (Muslim 234) and a
// star. The number of wudus done is kept on the device: "bb.wudukids.count".
const KEY = 'wudukids.count';

const STEPS = [
    { icon: 'favorite', times: 1, en: ['Intend and say Bismillah', 'In your heart: “I am making wudu for Allah.” Then say «بِسْمِ اللَّهِ».'], ar: ['انوِ وقل: بسم الله', 'في قلبك: «أتوضّأ لله». ثم قل: «بِسْمِ اللَّهِ».'], fr: ['L’intention et Bismillah', 'Dans ton cœur : « Je fais mes ablutions pour Allah. » Puis dis «بِسْمِ اللَّهِ».'] },
    { icon: 'back_hand', times: 3, en: ['Wash your hands', 'Both hands up to the wrists, between the fingers too.'], ar: ['اغسل يديك', 'كفّيك إلى الرسغين، وبين الأصابع.'], fr: ['Lave tes mains', 'Les deux mains jusqu’aux poignets, entre les doigts aussi.'] },
    { icon: 'water_drop', times: 3, en: ['Rinse your mouth', 'Take water in your mouth, swirl it, and spit it out.'], ar: ['تمضمض', 'خذ ماءً في فمك، حرّكه، ثم أخرجه.'], fr: ['Rince ta bouche', 'Prends de l’eau dans ta bouche, fais-la tourner, et recrache-la.'] },
    { icon: 'air', times: 3, en: ['Clean your nose', 'Sniff a little water gently, then blow it out with your left hand.'], ar: ['استنشق واستنثر', 'استنشق قليلًا من الماء برفق، ثم أخرجه بيدك اليسرى.'], fr: ['Nettoie ton nez', 'Aspire un peu d’eau doucement, puis souffle-la avec la main gauche.'] },
    { icon: 'face', times: 3, en: ['Wash your face', 'From your hair to your chin, and from ear to ear.'], ar: ['اغسل وجهك', 'من منابت الشعر إلى الذقن، ومن الأذن إلى الأذن.'], fr: ['Lave ton visage', 'Des cheveux au menton, et d’une oreille à l’autre.'] },
    { icon: 'front_hand', times: 3, en: ['Wash your arms', 'The right arm first, up to and including the elbow; then the left.'], ar: ['اغسل ذراعيك', 'اليمنى أولًا إلى المرفق ومعه، ثم اليسرى.'], fr: ['Lave tes bras', 'Le bras droit d’abord, jusqu’au coude compris ; puis le gauche.'] },
    { icon: 'self_improvement', times: 1, en: ['Wipe your head and ears', 'Wet hands from the front of your head to the back and back again (Bukhari 186), then wipe your ears.'], ar: ['امسح رأسك وأذنيك', 'بيدين مبلولتين من مقدّم الرأس إلى القفا ثم ارجع (البخاري ١٨٦)، ثم امسح أذنيك.'], fr: ['Essuie ta tête et tes oreilles', 'Mains mouillées, de l’avant de la tête vers l’arrière puis retour (Boukhari 186), puis essuie tes oreilles.'] },
    { icon: 'steps', times: 3, en: ['Wash your feet', 'The right foot first, up to and including the ankle, between the toes; then the left.'], ar: ['اغسل قدميك', 'اليمنى أولًا إلى الكعبين ومعهما، وبين الأصابع، ثم اليسرى.'], fr: ['Lave tes pieds', 'Le pied droit d’abord, jusqu’à la cheville comprise, entre les orteils ; puis le gauche.'] }
];

export class WuduSteps extends I18nElement {
    static properties = { stepIndex: { state: true }, washes: { state: true }, doneCount: { state: true } };

    static strings = {
        en: { step: 'Step {a} of {b}', tap: 'Done!', tapN: 'Done! ({a}/{b})', back: 'Back', finished: 'Your wudu is complete!', dua: 'Now say:', again: 'Again', count: { one: '1 wudu done', other: '{n} wudus done' }, water: 'Use a little water: the Prophet ﷺ made wudu with about two thirds of a litre.' },
        ar: { step: 'الخطوة {a} من {b}', tap: 'تمّ!', tapN: 'تمّ! ({a}/{b})', back: 'رجوع', finished: 'اكتمل وضوؤك!', dua: 'والآن قل:', again: 'من جديد', count: { one: 'وضوء واحد', two: 'وضوءان', few: '{n} وضوءات', many: '{n} وضوءًا' }, water: 'لا تُسرف في الماء: كان النبي ﷺ يتوضّأ بالمُدّ، نحو ثلثي لتر.' },
        fr: { step: 'Étape {a} sur {b}', tap: 'Fait !', tapN: 'Fait ! ({a}/{b})', back: 'Retour', finished: 'Tes ablutions sont complètes !', dua: 'Maintenant dis :', again: 'Encore', count: { one: '1 ablution faite', other: '{n} ablutions faites' }, water: 'Utilise peu d’eau : le Prophète ﷺ faisait ses ablutions avec environ deux tiers de litre.' }
    };

    static styles = [base, kit, css`
        :host { --c: var(--app-color, #2f8f8a); }
        .panel { justify-items: center; text-align: center; }
        .pic { width: 132px; height: 132px; border-radius: 50%; display: grid; place-items: center;
            background: color-mix(in srgb, var(--c) 14%, var(--bb-surface)); color: var(--ct); }
        .pic .icon { font-size: 76px; }
        h3 { font-size: 1.4rem; }
        .say { font-family: var(--bb-font-quran, inherit); font-size: 1.35rem; line-height: 2; direction: rtl; }
        .dots { display: flex; gap: 6px; justify-content: center; flex-wrap: wrap; }
        .dots i { width: 12px; height: 12px; border-radius: 50%; background: var(--bb-surface-2); }
        .dots i.on { background: var(--c); }
        .row { display: flex; gap: 8px; justify-content: center; flex-wrap: wrap; }
        .btn.big { min-height: 56px; min-width: 180px; font-size: 1.15rem; }
        .star { font-size: 4rem; line-height: 1; }
        .bar { width: 100%; }
    `];

    constructor() {
        super();
        this.stepIndex = 0;
        this.washes = 0;
        this.doneCount = store.get(KEY, 0);
    }

    tap() {
        const st = STEPS[this.stepIndex];
        if (this.washes + 1 < st.times) { this.washes++; return; }
        this.washes = 0;
        this.stepIndex++;
        if (this.stepIndex === STEPS.length) { this.doneCount++; store.set(KEY, this.doneCount); }
    }

    back() { if (this.stepIndex > 0) { this.stepIndex--; this.washes = 0; } }

    render() {
        const lang = ['ar', 'fr'].includes(this.lang) ? this.lang : 'en';
        if (this.stepIndex >= STEPS.length) return html`<div class="card panel">
            <span class="star" aria-hidden="true">⭐</span>
            <h3>${this.t('finished')}</h3>
            <p>${this.t('dua')}</p>
            <p class="say">«أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ»</p>
            <p class="note">(${lang === 'ar' ? 'مسلم ٢٣٤' : lang === 'fr' ? 'Mouslim 234' : 'Muslim 234'})</p>
            <span class="chip">${icon('water_drop')}${this.tn('count', this.doneCount)}</span>
            <button class="btn big" @click=${() => { this.stepIndex = 0; this.washes = 0; }}>${this.t('again')}</button>
        </div>`;
        const st = STEPS[this.stepIndex], [title, text] = st[lang];
        return html`<div class="card panel">
            <p class="note">${this.t('step', { a: this.num(this.stepIndex + 1), b: this.num(STEPS.length) })}</p>
            <div class="bar"><i style="width:${this.stepIndex / STEPS.length * 100}%"></i></div>
            <div class="pic">${icon(st.icon)}</div>
            <h3>${title}</h3>
            <p>${text}</p>
            ${st.times > 1 ? html`<div class="dots" aria-hidden="true">${Array.from({ length: st.times }, (_, k) => html`<i class=${k < this.washes ? 'on' : ''}></i>`)}</div>` : ''}
            <div class="row">
                ${this.stepIndex ? html`<button class="btn ghost" @click=${() => this.back()}>${this.t('back')}</button>` : ''}
                <button class="btn big" @click=${() => this.tap()}>${st.times > 1 ? this.t('tapN', { a: this.num(this.washes + 1), b: this.num(st.times) }) : this.t('tap')}</button>
            </div>
            <p class="note">${icon('water_drop')} ${this.t('water')}</p>
        </div>`;
    }
}

customElements.get('wudu-steps') || customElements.define('wudu-steps', WuduSteps);
