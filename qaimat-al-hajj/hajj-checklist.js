import { html, css } from '../lib/lit.js';
import { I18nElement, pick } from '../lib/i18n.js';
import { base, icon } from '../lib/ui.js';
import { kit } from '../lib/kit.js';
import { store } from '../lib/store.js';

// <hajj-checklist>: what to do and take, from before the journey to the farewell tawaf, ticked off on the way. For
// ʿUmra only, or Hajj (tamattuʿ: ʿUmra first, then the days of Hajj, 8 to 13 Dhu al-Hijja). On this device:
// "bb.hajj.check" = { mode: 'umrah' | 'hajj', done: { id: true } }.
const KEY = 'hajj.check';
const t3 = (en, ar, fr) => ({ en, ar, fr });
const I = (id, en, ar, fr, go) => ({ id, label: t3(en, ar, fr), go });

const STAGES = [
    { id: 'before', icon: 'flight_takeoff', title: t3('Before you travel', 'قبل السفر', 'Avant de partir'), items: [
        I('visa', 'Passport, visa or Nusuk permit, tickets, the hotel’s address', 'الجواز والتأشيرة أو تصريح نسك، والتذاكر، وعنوان الفندق', 'Passeport, visa ou permis Nousouk, billets, adresse de l’hôtel'),
        I('vacc', 'The vaccinations Saudi Arabia requires (meningitis) and your doctor’s advice', 'التطعيمات التي تشترطها السعودية (الحمى الشوكية)، ونصيحة طبيبك', 'Les vaccins exigés par l’Arabie saoudite (méningite) et l’avis de ton médecin'),
        I('debts', 'Settle your debts, return what you owe, write your will', 'اقضِ ديونك، وردّ الحقوق، واكتب وصيتك', 'Règle tes dettes, rends ce que tu dois, écris ton testament', '/al-wasiyya/'),
        I('forgive', 'Ask your family and friends to forgive you, and leave them provided for', 'استسمح أهلك وأصحابك، واترك لأهلك نفقتهم', 'Demande pardon à ta famille et tes amis, et laisse-leur de quoi vivre'),
        I('learn', 'Learn the rites before you go', 'تعلّم المناسك قبل أن تذهب', 'Apprends les rites avant de partir', '/al-hajj/'),
        I('money', 'Money for the hady (the sacrifice, for tamattuʿ) and the journey, from halal earnings', 'نفقة الهدي (للمتمتع) والسفر، من مال حلال', 'L’argent du hady (le sacrifice, pour le tamattouʿ) et du voyage, d’origine licite')
    ] },
    { id: 'bag', icon: 'luggage', title: t3('In the bag', 'في الحقيبة', 'Dans le sac'), items: [
        I('ihram', 'Men: two white ihram cloths (and a spare set), a belt; women: ordinary loose modest clothes', 'للرجل: إزار ورداء أبيضان (وطقم احتياطي)، وحزام؛ وللمرأة: ثيابها العادية الساترة الواسعة', 'Hommes : deux tissus blancs d’ihram (et un rechange), une ceinture ; femmes : leurs habits amples et pudiques habituels'),
        I('sandals', 'Sandals that leave the ankles uncovered (men), comfortable for walking', 'نعلان لا تستران الكعبين (للرجل)، مريحان للمشي', 'Des sandales qui laissent les chevilles découvertes (hommes), confortables pour marcher'),
        I('unscented', 'Unscented soap, shampoo and cream for the time in ihram', 'صابون وشامبو وكريم بلا عطر لوقت الإحرام', 'Savon, shampoing et crème sans parfum pour la période d’ihram'),
        I('meds', 'Your medicines with their prescription, plasters, sun cream without scent', 'أدويتك مع وصفتها، ولصقات، وواقي شمس بلا عطر', 'Tes médicaments avec l’ordonnance, des pansements, une crème solaire sans parfum'),
        I('small', 'A small shoulder bag, a water bottle, an umbrella, a power bank', 'حقيبة كتف صغيرة، وقارورة ماء، ومظلة، وشاحن متنقل', 'Un petit sac à bandoulière, une gourde, un parapluie, une batterie externe'),
        I('pebbles', 'A small pouch for the pebbles, and a card with your group’s name and phone', 'كيس صغير للحصى، وبطاقة باسم حملتك ورقمها', 'Une petite pochette pour les cailloux, et une carte avec le nom et le numéro de ton groupe'),
        I('mushaf', 'A small mushaf and the adhkar (or this site, kept offline)', 'مصحف صغير والأذكار (أو هذا الموقع محفوظًا دون اتصال)', 'Un petit moushaf et les adhkar (ou ce site, gardé hors ligne)', '/profile/#offline')
    ] },
    { id: 'miqat', icon: 'checkroom', title: t3('At the miqat', 'عند الميقات', 'Au miqat'), items: [
        I('ghusl', 'Ghusl, trim nails and hair if needed; men perfume the body (not the clothes)', 'الاغتسال، وتقليم الأظفار والشعر إن احتاج؛ ويتطيّب الرجل في بدنه لا ثيابه', 'Le ghousl, couper ongles et cheveux si besoin ; l’homme se parfume le corps (pas les habits)'),
        I('wear', 'Put on the ihram clothes before the miqat (on a plane, before it is announced)', 'البس ثياب الإحرام قبل الميقات (وفي الطائرة قبل الإعلان عنه)', 'Mets les habits d’ihram avant le miqat (en avion, avant l’annonce)'),
        I('niyya', 'The intention at the miqat: «لَبَّيْكَ عُمْرَةً»', 'النية عند الميقات: «لَبَّيْكَ عُمْرَةً»', 'L’intention au miqat : «لَبَّيْكَ عُمْرَةً»'),
        I('talbiya', 'The talbiya, aloud for men, until you start the tawaf', 'التلبية، يرفع بها الرجل صوته، حتى تبدأ الطواف', 'La talbiya, à voix haute pour les hommes, jusqu’au début du tawaf'),
        I('forbidden', 'Now avoid: perfume, cutting hair or nails, sewn clothes (men), covering the head (men), the niqab and gloves (women), hunting, marriage and intimacy', 'اجتنب الآن: الطيب، وأخذ الشعر والأظفار، والمخيط (للرجل)، وتغطية الرأس (للرجل)، والنقاب والقفازين (للمرأة)، والصيد، والنكاح والجماع', 'Évite désormais : parfum, couper cheveux ou ongles, habits cousus (hommes), couvrir la tête (hommes), niqab et gants (femmes), chasse, mariage et rapports')
    ] },
    { id: 'umrah', icon: 'cached', title: t3('The ʿUmra', 'العمرة', 'La ʿOumra'), items: [
        I('enter', 'Enter al-Masjid al-Haram with the right foot and its duʿa', 'ادخل المسجد الحرام بالرجل اليمنى ودعائه', 'Entre à al-Masjid al-Haram du pied droit, avec son invocation'),
        I('tawaf', 'Tawaf: seven rounds from the Black Stone, the Kaʿba on your left; men uncover the right shoulder', 'الطواف: سبعة أشواط من الحجر الأسود والكعبة عن يسارك، ويضطبع الرجل', 'Le tawaf : sept tours depuis la Pierre noire, la Kaʿba à ta gauche ; les hommes découvrent l’épaule droite', '/adad-al-ashwat/'),
        I('maqam', 'Two rakʿas behind the Maqam of Ibrahim if you can, then Zamzam', 'ركعتان خلف مقام إبراهيم إن تيسّر، ثم ماء زمزم', 'Deux rakʿas derrière le Maqam d’Ibrahim si possible, puis Zamzam'),
        I('sai', 'Saʿi: seven runs from Safa to Marwa', 'السعي: سبعة أشواط من الصفا إلى المروة', 'Le saʿy : sept parcours de Safa à Marwa', '/adad-al-ashwat/'),
        I('hair', 'Men shave or shorten the hair, women cut a fingertip’s length: the ʿUmra is done', 'يحلق الرجل أو يقصّر، وتقصّ المرأة قدر أنملة: تمّت العمرة', 'Les hommes rasent ou raccourcissent, les femmes coupent le bout d’une phalange : la ʿOumra est faite')
    ] },
    { id: 'd8', hajj: true, icon: 'counter_8', title: t3('8 Dhu al-Hijja: Mina', '٨ ذي الحجة: منى', '8 Dhou al-Hijja : Mina'), items: [
        I('ihram8', 'Ihram for Hajj from where you are staying: «لَبَّيْكَ حَجًّا»', 'الإحرام بالحج من مكانك: «لَبَّيْكَ حَجًّا»', 'L’ihram du Hajj depuis ton logement : «لَبَّيْكَ حَجًّا»'),
        I('mina8', 'Mina: Dhuhr, ʿAsr, Maghrib, ʿIsha and Fajr, each on time, the four-rakʿa ones shortened to two', 'منى: الظهر والعصر والمغرب والعشاء والفجر، كلٌّ في وقته، والرباعية ركعتان', 'Mina : Dhohr, ʿAsr, Maghrib, ʿIcha et Fajr, chacune à son heure, celles de quatre rakʿas réduites à deux')
    ] },
    { id: 'd9', hajj: true, icon: 'landscape', title: t3('9 Dhu al-Hijja: ʿArafa', '٩ ذي الحجة: عرفة', '9 Dhou al-Hijja : ʿArafa'), items: [
        I('arafa', 'Be within ʿArafa after midday: “Hajj is ʿArafa”', 'كن داخل حدود عرفة بعد الزوال: «الحج عرفة»', 'Sois dans les limites de ʿArafa après midi : « Le Hajj, c’est ʿArafa »'),
        I('jam', 'Dhuhr and ʿAsr together, shortened, at the time of Dhuhr', 'الظهر والعصر جمعًا وقصرًا في وقت الظهر', 'Dhohr et ʿAsr réunies et raccourcies, à l’heure du Dhohr'),
        I('dua9', 'Duʿa and dhikr, facing the qibla, until sunset', 'الدعاء والذكر مستقبل القبلة حتى الغروب', 'Invocation et dhikr, face à la qibla, jusqu’au coucher du soleil', '/daawati/'),
        I('muzdalifa', 'After sunset, Muzdalifa: Maghrib and ʿIsha together, then sleep there; collect small pebbles', 'بعد الغروب إلى مزدلفة: المغرب والعشاء جمعًا، ثم المبيت بها؛ والتقط حصى صغيرًا', 'Après le coucher, Mouzdalifa : Maghrib et ʿIcha réunies, puis y dormir ; ramasse de petits cailloux')
    ] },
    { id: 'd10', hajj: true, icon: 'celebration', title: t3('10 Dhu al-Hijja: the day of sacrifice', '١٠ ذي الحجة: يوم النحر', '10 Dhou al-Hijja : le jour du sacrifice'), items: [
        I('fajr10', 'Fajr at Muzdalifa, dhikr until it is light (the weak may leave after midnight)', 'الفجر بمزدلفة والذكر حتى الإسفار (وللضعفة الدفع بعد منتصف الليل)', 'Le Fajr à Mouzdalifa, dhikr jusqu’à la clarté (les faibles peuvent partir après minuit)'),
        I('aqaba', 'Jamrat al-ʿAqaba: seven pebbles, «اللَّهُ أَكْبَرُ» with each; the talbiya stops', 'جمرة العقبة: سبع حصيات، مع كل حصاة «اللَّهُ أَكْبَرُ»، وتنقطع التلبية', 'Jamrat al-ʿAqaba : sept cailloux, «اللَّهُ أَكْبَرُ» à chacun ; la talbiya s’arrête'),
        I('hady', 'The hady (sacrifice), yourself or through the official coupon', 'ذبح الهدي، بنفسك أو بصك الهدي الرسمي', 'Le hady (sacrifice), toi-même ou par le coupon officiel', '/al-udhiya/'),
        I('shave10', 'Shave or shorten the hair: everything but intimacy is allowed again', 'الحلق أو التقصير: يحلّ لك كل شيء إلا النساء', 'Raser ou raccourcir : tout redevient permis sauf les rapports'),
        I('ifada', 'Tawaf al-Ifada and the saʿi of Hajj (they may be done in the next days)', 'طواف الإفاضة وسعي الحج (ويجوز تأخيرهما إلى الأيام التالية)', 'Le tawaf al-Ifada et le saʿy du Hajj (ils peuvent attendre les jours suivants)', '/adad-al-ashwat/')
    ] },
    { id: 'd11', hajj: true, icon: 'event_repeat', title: t3('11–13 Dhu al-Hijja: the days of Tashriq', '١١–١٣ ذي الحجة: أيام التشريق', '11–13 Dhou al-Hijja : les jours de Tachriq'), items: [
        I('nights', 'Spend the nights in Mina', 'المبيت بمنى لياليها', 'Passer les nuits à Mina'),
        I('three', 'Each day after midday: the small, the middle, then the big jamra, seven pebbles each, with duʿa after the first two', 'كل يوم بعد الزوال: الصغرى ثم الوسطى ثم الكبرى، سبعًا سبعًا، والدعاء بعد الأوليين', 'Chaque jour après midi : la petite, la moyenne, puis la grande jamra, sept cailloux chacune, avec invocation après les deux premières'),
        I('leave12', 'To leave on the 12th, be out of Mina before sunset; otherwise stay and stone on the 13th', 'من تعجّل خرج من منى قبل غروب يوم ١٢، وإلا بات ورمى يوم ١٣', 'Pour partir le 12, quitte Mina avant le coucher du soleil ; sinon reste et lapide le 13'),
        I('takbir', 'The takbir of the days of Tashriq after the prayers and throughout the day', 'التكبير في أيام التشريق أدبار الصلوات وفي كل وقت', 'Le takbir des jours de Tachriq après les prières et tout au long du jour', '/takbirat-al-id/')
    ] },
    { id: 'end', icon: 'waving_hand', title: t3('Before leaving Makka', 'قبل مغادرة مكة', 'Avant de quitter La Mecque'), items: [
        I('wada', 'The farewell tawaf, the last thing before you leave (not for women in their period)', 'طواف الوداع آخر عهدك بالبيت (ويسقط عن الحائض)', 'Le tawaf d’adieu, la dernière chose avant de partir (pas pour la femme en règles)'),
        I('after', 'Keep what you gained: the prayer, the Quran, the good company', 'حافظ على ما كسبت: الصلاة والقرآن والصحبة الصالحة', 'Garde ce que tu as gagné : la prière, le Coran, la bonne compagnie')
    ] }
];

export class HajjChecklist extends I18nElement {
    static properties = { data: { state: true }, open: { state: true } };

    static strings = {
        en: { umrah: 'ʿUmra', hajj: 'Hajj (tamattuʿ)', done: '{a} of {b} done', reset: 'Untick all', more: 'Open', privacy: 'Ticks are kept on this device.' },
        ar: { umrah: 'عمرة', hajj: 'حج (تمتّع)', done: 'أُنجز {a} من {b}', reset: 'أزل كل العلامات', more: 'افتح', privacy: 'تُحفظ العلامات على هذا الجهاز.' },
        fr: { umrah: 'ʿOumra', hajj: 'Hajj (tamattouʿ)', done: '{a} sur {b} faits', reset: 'Tout décocher', more: 'Ouvrir', privacy: 'Les coches restent sur cet appareil.' }
    };

    static styles = [base, kit, css`
        :host { --c: var(--app-color, #8a6d3b); }
        details { border-radius: 12px; background: var(--bb-surface-2); }
        summary { list-style: none; cursor: pointer; padding: 12px; display: grid; grid-template-columns: auto minmax(0, 1fr) auto; gap: 10px; align-items: center; min-height: 48px; }
        summary::-webkit-details-marker { display: none; }
        summary .icon { color: var(--ct); }
        summary small { color: var(--bb-muted); font-size: .8rem; white-space: nowrap; }
        summary.all small { color: var(--ct); font-weight: 700; }
        ul { list-style: none; margin: 0; padding: 0 12px 12px; display: grid; gap: 6px; }
        label.item { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 10px; align-items: start; padding: 8px; border-radius: 10px; background: var(--bb-elevated); cursor: pointer; line-height: 1.7; }
        label.item input { margin-top: 5px; width: 20px; height: 20px; }
        label.item.on span { color: var(--bb-muted); text-decoration: line-through; }
        label.item a { font-size: .82rem; color: var(--ct); margin-inline-start: 6px; text-decoration: none; }
        .list { display: grid; gap: 8px; }
    `];

    constructor() {
        super();
        this.data = { mode: 'hajj', done: {}, ...store.get(KEY, {}) };
    }

    save(d) { this.data = d; store.set(KEY, d); }

    toggle(id) {
        const done = { ...this.data.done };
        if (done[id]) delete done[id]; else done[id] = true;
        this.save({ ...this.data, done });
    }

    render() {
        const stages = STAGES.filter(s => this.data.mode === 'hajj' || !s.hajj);
        const items = stages.flatMap(s => s.items), n = items.filter(i => this.data.done[i.id]).length;
        // The first stage not finished is open.
        const firstOpen = stages.find(s => s.items.some(i => !this.data.done[i.id]))?.id;
        return html`<div class="card panel">
            <div class="seg" role="group">${['umrah', 'hajj'].map(m => html`<button aria-pressed=${this.data.mode === m} @click=${() => this.save({ ...this.data, mode: m })}><span>${this.t(m)}</span></button>`)}</div>
            <p class="note">${this.t('done', { a: this.num(n), b: this.num(items.length) })}</p>
            <div class="bar"><i style="width:${items.length ? n / items.length * 100 : 0}%"></i></div>
            <div class="list">${stages.map(s => {
                const k = s.items.filter(i => this.data.done[i.id]).length, all = k === s.items.length;
                return html`<details ?open=${s.id === firstOpen}>
                    <summary class=${all ? 'all' : ''}>${icon(all ? 'check_circle' : s.icon)}<b>${pick(s.title, this.lang)}</b><small>${this.num(k)}/${this.num(s.items.length)}</small></summary>
                    <ul>${s.items.map(i => html`<li><label class="item ${this.data.done[i.id] ? 'on' : ''}">
                        <input type="checkbox" .checked=${!!this.data.done[i.id]} @change=${() => this.toggle(i.id)}>
                        <span>${pick(i.label, this.lang)}${i.go ? html`<a href=${i.go} @click=${e => e.stopPropagation()}>${this.t('more')} ›</a>` : ''}</span>
                    </label></li>`)}</ul>
                </details>`;
            })}</div>
            ${n ? html`<button class="btn ghost" style="justify-self:start" @click=${() => this.save({ ...this.data, done: {} })}>${icon('restart_alt')}${this.t('reset')}</button>` : ''}
            <p class="note">${icon('lock')} ${this.t('privacy')}</p>
        </div>`;
    }
}

customElements.get('hajj-checklist') || customElements.define('hajj-checklist', HajjChecklist);
