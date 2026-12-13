import { html, css } from '../lib/lit.js';
import { I18nElement, pick } from '../lib/i18n.js';
import { base, icon } from '../lib/ui.js';
import { kit } from '../lib/kit.js';
import { logActivity } from '../lib/store.js';
import { t } from '../lib/guide.js';
import { salatKey } from '../lib/salat-now.js';

// <after-prayer>: the adhkar after the obligatory prayer, in their order, each with a counter: tap the card to count,
// it closes when its number is reached and the next one opens. After Fajr and Maghrib, the tahlil ten times is added.
// The prayer is guessed from the hour (lib/salat-now.js) and can be changed. Every wording and reference checked.
const ADHKAR = [
    { id: 'istighfar', n: 3, ar: 'أَسْتَغْفِرُ اللَّهَ', meaning: t('I ask Allah’s forgiveness.', '', 'Je demande pardon à Allah.'),
      ref: t('Muslim 591', 'مسلم ٥٩١', 'Mouslim 591') },
    { id: 'salam', n: 1, ar: 'اللَّهُمَّ أَنْتَ السَّلَامُ، وَمِنْكَ السَّلَامُ، تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ',
      meaning: t('O Allah, You are Peace and from You is peace. Blessed are You, Owner of majesty and honour.', '', 'Ô Allah, Tu es la Paix et de Toi vient la paix. Béni sois-Tu, ô Détenteur de la majesté et de la noblesse.'),
      ref: t('Muslim 591', 'مسلم ٥٩١', 'Mouslim 591') },
    { id: 'mania', n: 1, ar: 'لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، اللَّهُمَّ لَا مَانِعَ لِمَا أَعْطَيْتَ، وَلَا مُعْطِيَ لِمَا مَنَعْتَ، وَلَا يَنْفَعُ ذَا الْجَدِّ مِنْكَ الْجَدُّ',
      meaning: t('None has the right to be worshipped but Allah alone, without partner; His is the dominion and the praise, and He is able to do all things. O Allah, none can withhold what You give or give what You withhold, and the wealth of the wealthy avails nothing against You.', '', 'Nul ne mérite d’être adoré sauf Allah, Seul, sans associé ; à Lui la royauté et la louange, et Il est capable de toute chose. Ô Allah, nul ne retient ce que Tu donnes ni ne donne ce que Tu retiens, et la fortune du fortuné ne lui sert de rien face à Toi.'),
      ref: t('Bukhari 844', 'البخاري ٨٤٤', 'Boukhari 844') },
    { id: 'niama', n: 1, ar: 'لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ، لَا إِلَهَ إِلَّا اللَّهُ، وَلَا نَعْبُدُ إِلَّا إِيَّاهُ، لَهُ النِّعْمَةُ وَلَهُ الْفَضْلُ، وَلَهُ الثَّنَاءُ الْحَسَنُ، لَا إِلَهَ إِلَّا اللَّهُ مُخْلِصِينَ لَهُ الدِّينَ وَلَوْ كَرِهَ الْكَافِرُونَ',
      meaning: t('…there is no might and no power except by Allah. None has the right to be worshipped but Allah, and we worship none but Him; His is the blessing, the bounty and the fine praise. None has the right to be worshipped but Allah, sincere to Him in religion, even if the disbelievers dislike it.', '', '…il n’y a de force ni de puissance que par Allah. Nul ne mérite d’être adoré sauf Allah, et nous n’adorons que Lui ; à Lui le bienfait, la grâce et la belle louange. Nul ne mérite d’être adoré sauf Allah, Lui vouant un culte sincère, dussent les mécréants le détester.'),
      ref: t('Muslim 594', 'مسلم ٥٩٤', 'Mouslim 594') },
    { id: 'subhan', n: 33, ar: 'سُبْحَانَ اللَّهِ', meaning: t('Glory be to Allah.', '', 'Gloire à Allah.'), ref: t('Muslim 597', 'مسلم ٥٩٧', 'Mouslim 597') },
    { id: 'hamd', n: 33, ar: 'الْحَمْدُ لِلَّهِ', meaning: t('Praise be to Allah.', '', 'Louange à Allah.'), ref: t('Muslim 597', 'مسلم ٥٩٧', 'Mouslim 597') },
    { id: 'akbar', n: 33, ar: 'اللَّهُ أَكْبَرُ', meaning: t('Allah is the Greatest.', '', 'Allah est le plus Grand.'), ref: t('Muslim 597', 'مسلم ٥٩٧', 'Mouslim 597') },
    { id: 'tamam', n: 1, ar: 'لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',
      meaning: t('…to complete the hundred: “his sins are forgiven, even if they are like the foam of the sea.”', '', '…pour compléter la centaine : « ses péchés lui sont pardonnés, fussent-ils comme l’écume de la mer. »'),
      note: t('', 'تمام المئة: «غُفِرَتْ خَطَايَاهُ وَإِنْ كَانَتْ مِثْلَ زَبَدِ الْبَحْرِ»', ''), ref: t('Muslim 597', 'مسلم ٥٩٧', 'Mouslim 597') },
    { id: 'kursi', n: 1, verse: true, ar: 'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ',
      meaning: t('Ayat al-Kursi (al-Baqara 2:255): “whoever recites it after every prayer, nothing stands between him and Paradise but death.”', '', 'Âyat al-Koursî (al-Baqara 2:255) : « quiconque la récite après chaque prière, rien ne le sépare du Paradis sinon la mort. »'),
      note: t('', 'آية الكرسي (البقرة ٢٥٥): «مَنْ قَرَأَ آيَةَ الْكُرْسِيِّ دُبُرَ كُلِّ صَلَاةٍ مَكْتُوبَةٍ لَمْ يَمْنَعْهُ مِنْ دُخُولِ الْجَنَّةِ إِلَّا أَنْ يَمُوتَ»', ''),
      ref: t('al-Nasaʾi, al-Sunan al-Kubra 9848; sahih (al-Albani, Sahih al-Jamiʿ 6464)', 'النسائي في الكبرى ٩٨٤٨، وصححه الألباني (صحيح الجامع ٦٤٦٤)', 'an-Nasaʾi, as-Sunan al-Koubra 9848 ; authentique (al-Albani, Sahih al-Jamiʿ 6464)') },
    { id: 'quls', n: 1, ar: 'قُلْ هُوَ اللَّهُ أَحَدٌ… · قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ… · قُلْ أَعُوذُ بِرَبِّ النَّاسِ…',
      meaning: t('The three Quls (al-Ikhlas, al-Falaq, an-Nas): “he told me to recite the muʿawwidhat after every prayer.”', '', 'Les trois Qouls (al-Ikhlas, al-Falaq, an-Nas) : « il m’a ordonné de réciter les muʿawwidhat après chaque prière. »'),
      note: t('', 'المعوذات: «أَمَرَنِي رَسُولُ اللَّهِ ﷺ أَنْ أَقْرَأَ بِالْمُعَوِّذَاتِ دُبُرَ كُلِّ صَلَاةٍ»', ''), ref: t('Abu Dawud 1523', 'أبو داود ١٥٢٣', 'Abou Daoud 1523'),
      links: [[112, 1, 4], [113, 1, 5], [114, 1, 6]] },
    { id: 'ainni', n: 1, ar: 'اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ، وَشُكْرِكَ، وَحُسْنِ عِبَادَتِكَ',
      meaning: t('O Allah, help me to remember You, to thank You and to worship You well. (He told Muʿadh never to leave it after a prayer.)', 'وصّى بها النبي ﷺ معاذًا ألا يدعها دبر كل صلاة.', 'Ô Allah, aide-moi à T’invoquer, à Te remercier et à bien T’adorer. (Il recommanda à Muʿadh de ne jamais la délaisser après une prière.)'),
      ref: t('Abu Dawud 1522', 'أبو داود ١٥٢٢', 'Abou Daoud 1522') },
    { id: 'ashr', n: 10, only: ['fajr', 'maghrib'], ar: 'لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، يُحْيِي وَيُمِيتُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',
      meaning: t('After Fajr and Maghrib, ten times: “…He gives life and causes death, and He is able to do all things.”', 'بعد الفجر والمغرب عشر مرات.', 'Après le Fajr et le Maghrib, dix fois : « …Il fait vivre et fait mourir, et Il est capable de toute chose. »'),
      ref: t('al-Tirmidhi 3474 (Fajr), 3534 (Maghrib)', 'الترمذي ٣٤٧٤ (الفجر)، ٣٥٣٤ (المغرب)', 'at-Tirmidhi 3474 (Fajr), 3534 (Maghrib)') }
];
const PRAYERS = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];
const GUESS = { qiyam: 'fajr', fajrSoon: 'fajr', fajr: 'fajr', sunrise: 'fajr', duha: 'fajr', dhuhrSoon: 'dhuhr', dhuhr: 'dhuhr', asrSoon: 'asr', asr: 'asr', maghrib: 'maghrib', isha: 'isha', night: 'isha' };

export class AfterPrayer extends I18nElement {
    static properties = { prayer: { state: true }, counts: { state: true } };

    static strings = {
        en: { after: 'After', prayers: { fajr: 'Fajr', dhuhr: 'Dhuhr', asr: 'ʿAsr', maghrib: 'Maghrib', isha: 'ʿIsha' }, tap: 'Tap to count', done: 'Done', reset: 'Start again',
            all: 'All done — may Allah accept from you.', progress: '{a} of {b}' },
        ar: { after: 'بعد', prayers: { fajr: 'الفجر', dhuhr: 'الظهر', asr: 'العصر', maghrib: 'المغرب', isha: 'العشاء' }, tap: 'اضغط للعدّ', done: 'تمّ', reset: 'من جديد',
            all: 'أتممتها — تقبّل الله منك.', progress: '{a} من {b}' },
        fr: { after: 'Après', prayers: { fajr: 'Fajr', dhuhr: 'Dhouhr', asr: 'ʿAsr', maghrib: 'Maghrib', isha: 'ʿIsha' }, tap: 'Touchez pour compter', done: 'Fait', reset: 'Recommencer',
            all: 'Tout est fait — qu’Allah accepte de vous.', progress: '{a} sur {b}' }
    };

    static styles = [base, kit, css`
        :host { --c: var(--app-color, #9a4636); }
        .top { display: flex; gap: 8px; align-items: center; justify-content: space-between; flex-wrap: wrap; }
        .list { display: grid; gap: 10px; }
        .dh { display: grid; gap: 8px; padding: 14px 16px; border-radius: var(--bb-radius); border: 1px solid var(--bb-border); background: var(--bb-surface);
            text-align: start; font: inherit; color: inherit; cursor: pointer; width: 100%; position: relative; overflow: hidden; -webkit-tap-highlight-color: transparent; }
        .dh.cur { border-color: var(--c); box-shadow: 0 0 0 2px color-mix(in srgb, var(--c) 25%, transparent); }
        .dh.ok { opacity: .62; }
        .dh:active { transform: scale(.99); }
        .dh .ar { font-family: var(--bb-font-ar); font-size: 1.2rem; line-height: 2; direction: rtl; }
        .dh .ar.verse { font-family: var(--bb-font-quran); }
        .dh .m { color: var(--bb-muted); font-size: .9rem; line-height: 1.7; }
        .dh .foot { display: flex; justify-content: space-between; align-items: center; gap: 8px; }
        .dh cite { font-style: normal; font-size: .8rem; color: var(--bb-muted); }
        .count { font-variant-numeric: tabular-nums; font-weight: 700; color: var(--ct); display: inline-flex; align-items: center; gap: 4px; white-space: nowrap; }
        .fill { position: absolute; inset-inline-start: 0; bottom: 0; height: 3px; background: var(--c); transition: width .2s; }
        .all { text-align: center; font-weight: 600; color: var(--ct); }
    `];

    constructor() {
        super();
        this.prayer = GUESS[salatKey()] || 'dhuhr';
        this.counts = {};
    }

    get list() {
        return ADHKAR.filter(d => !d.only || d.only.includes(this.prayer));
    }

    tap(d) {
        const c = this.counts[d.id] || 0;
        if (c >= d.n) return;
        this.counts = { ...this.counts, [d.id]: c + 1 };
        if (navigator.vibrate && c + 1 === d.n) navigator.vibrate(30);
        if (this.list.every(x => (this.counts[x.id] || 0) >= x.n)) {
            logActivity('badsalat', 1, { label: { en: 'Adhkar after the prayer', ar: 'أذكار بعد الصلاة', fr: 'Adhkar après la prière' } });
        }
    }

    render() {
        const list = this.list;
        const cur = list.find(d => (this.counts[d.id] || 0) < d.n);
        const done = list.filter(d => (this.counts[d.id] || 0) >= d.n).length;
        return html`<div class="card panel">
            <div class="top">
                <div class="seg" role="group" aria-label=${this.t('after')}>
                    ${PRAYERS.map(p => html`<button aria-pressed=${this.prayer === p} @click=${() => { this.prayer = p; }}>${this.t('prayers')[p]}</button>`)}
                </div>
                <span class="chip">${this.t('progress', { a: this.num(done), b: this.num(list.length) })}</span>
            </div>
            <div class="list">
                ${list.map(d => {
                    const c = this.counts[d.id] || 0, ok = c >= d.n;
                    return html`<button class="dh ${ok ? 'ok' : ''} ${d === cur ? 'cur' : ''}" @click=${() => this.tap(d)} aria-label=${`${pick(d.ref, this.lang)} · ${this.t('progress', { a: this.num(c), b: this.num(d.n) })}`}>
                        <div class="ar ${d.verse ? 'verse' : ''}" lang="ar">${d.ar}</div>
                        ${pick(d.note, this.lang) ? html`<div class="m">${pick(d.note, this.lang)}</div>` : ''}
                        ${this.lang !== 'ar' || pick(d.meaning, 'ar') ? html`<div class="m">${pick(d.meaning, this.lang)}</div>` : ''}
                        <div class="foot"><cite>${pick(d.ref, this.lang)}</cite>
                            <span class="count">${ok ? html`${icon('check_circle', 'fill')}${this.t('done')}` : d.n > 1 ? this.t('progress', { a: this.num(c), b: this.num(d.n) }) : this.t('tap')}</span></div>
                        <i class="fill" style="width:${(c / d.n) * 100}%"></i>
                    </button>`;
                })}
            </div>
            ${cur ? '' : html`<p class="all">${this.t('all')}</p>`}
            ${done ? html`<button class="btn ghost" @click=${() => { this.counts = {}; }}>${icon('restart_alt')}${this.t('reset')}</button>` : ''}
        </div>`;
    }
}

customElements.get('after-prayer') || customElements.define('after-prayer', AfterPrayer);
