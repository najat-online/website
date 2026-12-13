import { html, css } from '../lib/lit.js';
import { I18nElement, pick } from '../lib/i18n.js';
import { base, icon } from '../lib/ui.js';
import { store, saveProgress, logActivity, dayKey } from '../lib/store.js';
import { t } from '../lib/guide.js';

// Sunnah of fitra (سنن الفطرة): clipping the nails, trimming the moustache, the armpits and the pubic hair,
// each with the days since it was last done and the forty-day limit (Muslim 258). A habit day — Monday and
// Thursday by default, Friday for many — is only a reminder: no authentic hadith fixes a day.
const ITEMS = [
    { id: 'nails', icon: 'content_cut', name: t('Clip the nails', 'تقليم الأظفار', 'Couper les ongles') },
    { id: 'moustache', icon: 'face', name: t('Trim the moustache', 'قصّ الشارب', 'Tailler la moustache'), men: true },
    { id: 'armpits', icon: 'accessibility', name: t('Armpit hair', 'نتف الإبط', 'Les aisselles') },
    { id: 'pubic', icon: 'shower', name: t('Pubic hair', 'حلق العانة', 'Les poils pubiens') }
];
const LIMIT = 40;
const DAYS = [1, 4, 5];
const DAY_NAMES = { 1: t('Monday', 'الإثنين', 'Lundi'), 4: t('Thursday', 'الخميس', 'Jeudi'), 5: t('Friday', 'الجمعة', 'Vendredi') };

/** The habit days chosen (Monday and Thursday unless changed). */
export const fitraDays = () => store.get('fitra.days', [1, 4]);

const GUIDE = {
    sections: [
        {
            id: 'five', icon: 'spa', title: t('Five things of the fitra', 'خمس من الفطرة', 'Cinq choses de la fitra'),
            blocks: [
                { hadith: { text: t('“Five things are of the fitra: circumcision, shaving the pubic hair, trimming the moustache, clipping the nails and plucking the armpits.”', '«الْفِطْرَةُ خَمْسٌ: الْخِتَانُ، وَالِاسْتِحْدَادُ، وَقَصُّ الشَّارِبِ، وَتَقْلِيمُ الْأَظْفَارِ، وَنَتْفُ الْآبَاطِ».', '« Cinq choses font partie de la fitra : la circoncision, raser le pubis, tailler la moustache, couper les ongles et épiler les aisselles. »'), ref: t('Bukhari 5889, Muslim 257 (Abu Hurayra)', 'البخاري ٥٨٨٩، مسلم ٢٥٧ (أبو هريرة)', 'Boukhari 5889, Mouslim 257 (Abou Hourayra)') } },
                { p: t('ʿAʾisha reported ten, adding letting the beard grow, the siwak, rinsing the nose, washing the knuckles and istinja with water (Muslim 261).', 'وفي حديث عائشة عشر، وزاد: إعفاء اللحية، والسواك، واستنشاق الماء، وغسل البراجم، وانتقاص الماء أي الاستنجاء (مسلم ٢٦١).', 'ʿAʾicha en rapporta dix, ajoutant : laisser pousser la barbe, le siwak, rincer le nez, laver les jointures des doigts et l’istinjaʾ à l’eau (Mouslim 261).') }
            ]
        },
        {
            id: 'when', icon: 'event_repeat', title: t('How often?', 'متى؟', 'À quelle fréquence ?'),
            blocks: [
                { hadith: { text: t('“A time was set for us for trimming the moustache, clipping the nails, plucking the armpits and shaving the pubic hair: that we not leave it more than forty nights.”', '«وُقِّتَ لَنَا فِي قَصِّ الشَّارِبِ، وَتَقْلِيمِ الْأَظْفَارِ، وَنَتْفِ الْإِبِطِ، وَحَلْقِ الْعَانَةِ، أَنْ لَا نَتْرُكَ أَكْثَرَ مِنْ أَرْبَعِينَ لَيْلَةً».', '« On nous a fixé un délai pour tailler la moustache, couper les ongles, épiler les aisselles et raser le pubis : ne pas laisser plus de quarante nuits. »'), ref: t('Muslim 258 (Anas)', 'مسلم ٢٥٨ (أنس)', 'Mouslim 258 (Anas)') } },
                { list: [
                    t('Forty days is the most; do it whenever it is needed, many do it weekly.', 'الأربعون أقصى حد، ويُفعل متى احتيج إليه، ويفعله كثيرون كل أسبوع.', 'Quarante jours est le maximum ; faites-le dès que nécessaire, beaucoup le font chaque semaine.'),
                    t('Choosing Monday, Thursday or Friday is a good habit, but the reports fixing a day for the nails are weak (Ibn Hajar, Fath al-Bari): do not believe one day carries a special reward.', 'تخصيص الإثنين أو الخميس أو الجمعة عادة حسنة، لكن الآثار في تعيين يوم لتقليم الأظفار ضعيفة (ابن حجر، فتح الباري): فلا يُعتقد فيه فضل خاص.', 'Choisir lundi, jeudi ou vendredi est une bonne habitude, mais les récits fixant un jour pour les ongles sont faibles (Ibn Hajar, Fath al-Bari) : ne croyez pas qu’un jour porte une récompense particulière.'),
                    t('Begin with the right hand: he ﷺ loved to start with the right in all his affairs (Bukhari 168).', 'ابدأ باليمين، فقد كان ﷺ يعجبه التيمّن في شأنه كله (البخاري ١٦٨).', 'Commencez par la droite : il ﷺ aimait commencer par la droite en toute chose (Boukhari 168).'),
                    t('Bury or throw away the clippings; no order of fingers is fixed by an authentic hadith.', 'ادفن القُلامة أو ألقها، ولم يصحّ في ترتيب الأصابع حديث.', 'Enterrez ou jetez les rognures ; aucun ordre des doigts n’est fixé par un hadith authentique.'),
                    t('In ihram, and for whoever will sacrifice from the first of Dhu al-Hijja until the sacrifice, the nails and hair are left (Muslim 1977).', 'لا يأخذ المحرم، ولا من أراد أن يضحّي من أول ذي الحجة حتى يضحّي، شيئاً من شعره وأظفاره (مسلم ١٩٧٧).', 'En ihram, et pour qui va sacrifier du premier Dhou al-Hijja jusqu’au sacrifice, on ne coupe ni ongles ni cheveux (Mouslim 1977).')] },
                { links: [{ href: '/salat-al-jumua/#deeds', icon: 'campaign', label: t('The rituals of Friday', 'سنن يوم الجمعة', 'Les rites du vendredi') }, { href: '/at-tahara/', icon: 'clean_hands', label: t('Purity (Tahara)', 'الطهارة', 'La purification') }] }
            ]
        }
    ]
};

export class FitraApp extends I18nElement {
    static properties = { done: { state: true }, days: { state: true } };

    static strings = {
        en: { lead: 'Cleanliness the Prophet ﷺ called the fitra, the nature Allah created us on. Tap when done: the days are counted to forty.', today: 'Done today', ago: { zero: 'Today', one: 'Yesterday', other: '{n} days ago' }, never: 'Not yet recorded', left: '{n} days left', over: 'More than 40 days', habit: 'My habit days', habitHint: 'The home page reminds you on these days.', men: 'For men' },
        ar: { lead: 'نظافةٌ سمّاها النبي ﷺ الفطرة التي خلقنا الله عليها. اضغط عند الفعل، وتُعدّ الأيام إلى الأربعين.', today: 'فعلته اليوم', ago: { zero: 'اليوم', one: 'أمس', other: 'منذ {n} يومًا' }, never: 'لم يُسجَّل بعد', left: 'بقي {n} يومًا', over: 'تجاوز ٤٠ يومًا', habit: 'أيام عادتي', habitHint: 'تذكّرك الصفحة الرئيسية في هذه الأيام.', men: 'للرجال' },
        fr: { lead: 'Une propreté que le Prophète ﷺ a appelée la fitra, la nature sur laquelle Allah nous a créés. Touchez quand c’est fait : les jours sont comptés jusqu’à quarante.', today: 'Fait aujourd’hui', ago: { zero: 'Aujourd’hui', one: 'Hier', other: 'Il y a {n} jours' }, never: 'Pas encore noté', left: 'Encore {n} jours', over: 'Plus de 40 jours', habit: 'Mes jours d’habitude', habitHint: 'La page d’accueil vous le rappelle ces jours-là.', men: 'Pour les hommes' }
    };

    static styles = [base, css`
        :host { display: block; min-height: 100vh; --c: #2f7a8a; }
        main { max-width: var(--bb-page, 760px); margin: 0 auto; padding: 18px var(--bb-gutter) var(--bb-page-end); display: grid; grid-template-columns: minmax(0, 1fr); gap: 14px; }
        .item { padding: 14px 16px; display: grid; grid-template-columns: 40px 1fr auto; gap: 12px; align-items: center; }
        .item > .icon { width: 40px; height: 40px; border-radius: var(--bb-radius); display: grid; place-items: center; color: var(--ct); background: color-mix(in srgb, var(--c) 14%, transparent); }
        .item b { display: block; }
        .item small { color: var(--bb-muted); }
        .item .tag { font-size: .72rem; margin-inline-start: 6px; color: var(--bb-muted); }
        .bar { grid-column: 1 / -1; height: 6px; border-radius: 999px; background: var(--bb-surface-2); overflow: hidden; }
        .bar i { display: block; height: 100%; background: var(--c); transition: width .3s; }
        .bar i.late { background: var(--bb-danger); }
        .item .btn { min-height: var(--bb-btn-sm, 38px); padding: 4px 12px; }
        .habit { padding: 14px 16px; display: grid; gap: 8px; }
        .habit small { color: var(--bb-muted); }
        .habit .row { display: flex; gap: 6px; flex-wrap: wrap; }
    `];

    constructor() {
        super();
        this.done = store.get('fitra.done', {});
        this.days = fitraDays();
    }

    connectedCallback() {
        super.connectedCallback();
        saveProgress('fitra', { ar: 'سنن الفطرة', en: 'Sunnah of fitra', fr: 'La fitra' });
    }

    mark(id) {
        this.done = { ...this.done, [id]: dayKey() };
        store.set('fitra.done', this.done);
        logActivity('fitra', 1, { label: ITEMS.find(x => x.id === id).name });
    }

    toggleDay(d) {
        this.days = this.days.includes(d) ? this.days.filter(x => x !== d) : [...this.days, d].sort();
        store.set('fitra.days', this.days);
    }

    since(id) {
        const at = this.done[id];
        if (!at) return null;
        const today = new Date(`${dayKey()}T12:00:00`);
        return Math.round((today - new Date(`${at}T12:00:00`)) / 86400000);
    }

    render() {
        const L = this.lang, ago = this.t('ago');
        return html`
            <bb-app-bar app="fitra"></bb-app-bar>
            <main>
                <p class="lead">${this.t('lead')}</p>
                ${ITEMS.map(x => {
                    const n = this.since(x.id);
                    const label = n === null ? this.t('never') : (n === 0 ? ago.zero : n === 1 ? ago.one : ago.other.replace('{n}', this.num(n)));
                    const late = n !== null && n > LIMIT;
                    return html`
                        <section class="item card">
                            ${icon(x.icon)}
                            <div><b>${pick(x.name, L)}${x.men ? html`<span class="tag">${this.t('men')}</span>` : ''}</b>
                                <small>${label}${n === null ? '' : ` · ${late ? this.t('over') : this.t('left', { n: this.num(LIMIT - n) })}`}</small></div>
                            <button class="btn ${n === 0 ? 'ghost' : ''}" @click=${() => this.mark(x.id)}>${icon(n === 0 ? 'check_circle' : 'check')}${this.t('today')}</button>
                            <div class="bar"><i class=${late ? 'late' : ''} style="width:${n === null ? 0 : Math.min(100, (n / LIMIT) * 100)}%"></i></div>
                        </section>`;
                })}
                <section class="habit card">
                    <b>${icon('event')} ${this.t('habit')}</b>
                    <div class="row">${DAYS.map(d => html`<button class="chip ${this.days.includes(d) ? 'active' : ''}" aria-pressed=${this.days.includes(d)} @click=${() => this.toggleDay(d)}>${pick(DAY_NAMES[d], L)}</button>`)}</div>
                    <small>${this.t('habitHint')}</small>
                </section>
                <bb-guide .doc=${GUIDE} key="fitra"></bb-guide>
            </main>`;
    }
}

customElements.get('fitra-app') || customElements.define('fitra-app', FitraApp);
