import { html, css } from '../lib/lit.js';
import { linkHadith, hadithStyles } from '../lib/hadith-links.js';
import { I18nElement, pick } from '../lib/i18n.js';
import { base, icon } from '../lib/ui.js';
import { store, setQuery, getQuery, saveProgress } from '../lib/store.js';
import { deckNav, deckStyles } from '../lib/kids-cards.js';
import { shareImage } from '../lib/share-image.js';
import { copyText, shareContent } from '../lib/share.js';
import '../lib/verse-modal.js';

// Dua flashcards for children: the moment of the day on the front, the dua on the back (Arabic,
// transliteration, meaning, source). Hadith texts and numbers are from /api/hadith; those outside
// Bukhari and Muslim are graded sahih or hasan there. ?n= keeps the card; learnt cards are remembered.
const t = (en, ar, fr) => ({ en, ar, fr });
const CARDS = [
    { icon: 'restaurant', color: '#e07a3f', when: t('Before eating', 'قبل الطعام', 'Avant de manger'),
      ar: 'بِسْمِ اللَّهِ', latin: 'Bismi-llāh', meaning: t('In the name of Allah.', 'باسم الله.', 'Au nom d’Allah.'), ref: t('Bukhari 5376', 'البخاري 5376', 'Boukhari 5376') },
    { icon: 'lunch_dining', color: '#d9a441', when: t('After eating', 'بعد الطعام', 'Après avoir mangé'),
      ar: 'الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَذَا وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ', latin: 'Al-ḥamdu li-llāhi-lladhī aṭʿamanī hādhā wa razaqanīhi min ghayri ḥawlin minnī wa lā quwwa',
      meaning: t('Praise be to Allah who fed me this and provided it for me, without any power or strength from me.', 'الحمد لله الذي أطعمني ورزقني بلا حول مني ولا قوة.', 'Louange à Allah qui m’a nourri de ceci et me l’a accordé, sans force ni puissance de ma part.'),
      ref: t('Tirmidhi 3458 (hasan)', 'الترمذي 3458', 'Tirmidhi 3458 (hasan)') },
    { icon: 'bedtime', color: '#5b4fa8', when: t('Before sleeping', 'قبل النوم', 'Avant de dormir'),
      ar: 'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا', latin: 'Bismika-llāhumma amūtu wa aḥyā', meaning: t('In Your name, O Allah, I die and I live.', 'باسمك يا الله أموت وأحيا.', 'En Ton nom, ô Allah, je meurs et je vis.'), ref: t('Bukhari 6324', 'البخاري 6324', 'Boukhari 6324') },
    { icon: 'wb_sunny', color: '#e0a03f', when: t('Waking up', 'عند الاستيقاظ', 'Au réveil'),
      ar: 'الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ', latin: 'Al-ḥamdu li-llāhi-lladhī aḥyānā baʿda mā amātanā wa ilayhi-n-nushūr',
      meaning: t('Praise be to Allah who gave us life after He made us die, and to Him is the return.', 'الحمد لله الذي أحيانا بعد النوم، وإليه نرجع.', 'Louange à Allah qui nous a rendu la vie après nous avoir fait mourir, et vers Lui est le retour.'), ref: t('Bukhari 6324', 'البخاري 6324', 'Boukhari 6324') },
    { icon: 'wc', color: '#3b82c4', when: t('Entering the toilet', 'عند دخول الخلاء', 'En entrant aux toilettes'),
      ar: 'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْخُبُثِ وَالْخَبَائِثِ', latin: 'Allāhumma innī aʿūdhu bika mina-l-khubuthi wa-l-khabāʾith',
      meaning: t('O Allah, I seek refuge in You from the male and female devils.', 'يا الله أعوذ بك من الشياطين ذكورهم وإناثهم.', 'Ô Allah, je cherche refuge auprès de Toi contre les démons mâles et femelles.'), ref: t('Bukhari 142', 'البخاري 142', 'Boukhari 142') },
    { icon: 'door_front', color: '#2f8f6b', when: t('Leaving the toilet', 'عند الخروج من الخلاء', 'En sortant des toilettes'),
      ar: 'غُفْرَانَكَ', latin: 'Ghufrānak', meaning: t('I ask Your forgiveness.', 'أسألك المغفرة.', 'Je demande Ton pardon.'), ref: t('Abu Dawud 30 (sahih)', 'أبو داود 30', 'Abou Daoud 30 (sahih)') },
    { icon: 'directions_walk', color: '#c0563b', when: t('Leaving home', 'عند الخروج من البيت', 'En sortant de la maison'),
      ar: 'بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ', latin: 'Bismi-llāh, tawakkaltu ʿala-llāh, lā ḥawla wa lā quwwata illā bi-llāh',
      meaning: t('In the name of Allah; I rely on Allah; there is no power and no strength except with Allah.', 'باسم الله، اعتمدت على الله، ولا حول ولا قوة إلا بالله.', 'Au nom d’Allah ; je m’en remets à Allah ; il n’y a de force ni de puissance qu’en Allah.'), ref: t('Abu Dawud 5095 (sahih)', 'أبو داود 5095', 'Abou Daoud 5095 (sahih)') },
    { icon: 'mosque', color: '#2ca4ab', when: t('Entering the mosque', 'عند دخول المسجد', 'En entrant à la mosquée'),
      ar: 'اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ', latin: 'Allāhumma-ftaḥ lī abwāba raḥmatik', meaning: t('O Allah, open for me the doors of Your mercy.', 'يا الله افتح لي أبواب رحمتك.', 'Ô Allah, ouvre-moi les portes de Ta miséricorde.'), ref: t('Muslim 713', 'مسلم 713', 'Mouslim 713') },
    { icon: 'logout', color: '#1f7a8c', when: t('Leaving the mosque', 'عند الخروج من المسجد', 'En sortant de la mosquée'),
      ar: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ', latin: 'Allāhumma innī asʾaluka min faḍlik', meaning: t('O Allah, I ask You of Your bounty.', 'يا الله أسألك من فضلك.', 'Ô Allah, je Te demande de Ta grâce.'), ref: t('Muslim 713', 'مسلم 713', 'Mouslim 713') },
    { icon: 'sentiment_satisfied', color: '#993945', when: t('When you sneeze', 'عند العطاس', 'Quand tu éternues'),
      ar: 'الْحَمْدُ لِلَّهِ', latin: 'Al-ḥamdu li-llāh — and the one who hears says: Yarḥamuka-llāh — and you answer: Yahdīkumu-llāhu wa yuṣliḥu bālakum',
      meaning: t('Praise be to Allah. — May Allah have mercy on you. — May Allah guide you and set your affairs right.', 'الحمد لله — ويقول من سمعه: يرحمك الله — فتجيبه: يهديكم الله ويصلح بالكم.', 'Louange à Allah. — Qu’Allah te fasse miséricorde. — Qu’Allah vous guide et améliore votre état.'), ref: t('Bukhari 6224', 'البخاري 6224', 'Boukhari 6224') },
    { icon: 'mood_bad', color: '#7a6a4f', when: t('When you are angry', 'عند الغضب', 'Quand tu es en colère'),
      ar: 'أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ', latin: 'Aʿūdhu bi-llāhi mina-sh-shayṭāni-r-rajīm', meaning: t('I seek refuge in Allah from Satan, the accursed.', 'ألتجئ إلى الله من الشيطان الرجيم.', 'Je cherche refuge auprès d’Allah contre Satan le maudit.'), ref: t('Bukhari 6115', 'البخاري 6115', 'Boukhari 6115') },
    { icon: 'family_restroom', color: '#4a8a5c', when: t('For your parents', 'للوالدين', 'Pour tes parents'),
      ar: 'رَبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا', latin: 'Rabbi-rḥamhumā kamā rabbayānī ṣaghīrā', meaning: t('My Lord, have mercy on them as they raised me when I was small.', 'يا ربّ ارحمهما كما ربّياني صغيرًا.', 'Seigneur, fais-leur miséricorde comme ils m’ont élevé tout petit.'), verse: [17, 24], ref: t('Quran 17:24', 'الإسراء: 24', 'Coran 17:24') },
    { icon: 'school', color: '#5a6fd6', when: t('Before learning', 'قبل التعلّم', 'Avant d’apprendre'),
      ar: 'رَبِّ زِدْنِي عِلْمًا', latin: 'Rabbi zidnī ʿilmā', meaning: t('My Lord, increase me in knowledge.', 'يا ربّ زدني علمًا.', 'Seigneur, accrois-moi en savoir.'), verse: [20, 114], ref: t('Quran 20:114', 'طه: 114', 'Coran 20:114') },
    { icon: 'directions_car', color: '#8a5a9e', when: t('Riding a car or a bus', 'عند ركوب السيارة', 'En montant en voiture'),
      ar: 'سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ، وَإِنَّا إِلَى رَبِّنَا لَمُنْقَلِبُونَ', latin: 'Subḥāna-lladhī sakhkhara lanā hādhā wa mā kunnā lahu muqrinīn, wa innā ilā rabbinā la-munqalibūn',
      meaning: t('Glory be to Him who has made this serve us, though we could not have done it ourselves; and to our Lord we will return.', 'سبحان من سخّر لنا هذا ولم نكن قادرين عليه، وإنا إلى ربنا راجعون.', 'Gloire à Celui qui a mis ceci à notre service, alors que nous n’en étions pas capables ; et vers notre Seigneur nous retournerons.'),
      verse: [43, 13, 14], ref: t('Quran 43:13–14', 'الزخرف: 13–14', 'Coran 43:13–14') }
];

export class DuakidsApp extends I18nElement {
    static cards = CARDS;
    static properties = { i: { state: true }, flipped: { state: true }, learnt: { state: true } };

    static strings = {
        en: { title: 'Duas for kids', lead: 'Tap the card to see the dua, then say it with your family.', tapToFlip: 'Tap to see the dua', learnt: 'I know it!', learntN: '{a} of {b} learnt', prev: 'Previous', next: 'Next', image: 'Image', open: 'See the verse' },
        ar: { title: 'أدعية للأطفال', lead: 'اضغط على البطاقة لترى الدعاء، ثم قُله مع أهلك.', tapToFlip: 'اضغط لترى الدعاء', learnt: 'حفظته!', learntN: 'حفظت {a} من {b}', prev: 'السابق', next: 'التالي', image: 'صورة', open: 'عرض الآية' },
        fr: { title: 'Douas pour enfants', lead: 'Touche la carte pour voir la doua, puis dis-la avec ta famille.', tapToFlip: 'Touche pour voir la doua', learnt: 'Je la connais !', learntN: '{a} sur {b} apprises', prev: 'Précédente', next: 'Suivante', image: 'Image', open: 'Voir le verset' }
    };

    static styles = [base, deckStyles, hadithStyles, css`
        :host { display: block; min-height: 100vh; }
        main { max-width: 560px; margin: 0 auto; padding: 18px var(--bb-gutter) var(--bb-page-end); display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; }
        .dots { display: flex; flex-wrap: wrap; justify-content: center; gap: 0; }
        /* a 12px dot in a 32px target, easy to tap on a phone */
        .dots button { width: 32px; height: 32px; border-radius: 50%; border: 10px solid transparent; padding: 0; background: var(--bb-border); background-clip: padding-box; cursor: pointer; }
        .dots button.on { background: var(--k); transform: scale(1.3); }
        .dots button.learnt { box-shadow: inset 0 0 0 2px var(--bb-success); }
        .flash { perspective: 1200px; cursor: pointer; }
        .inner { position: relative; min-height: 360px; transition: transform .5s var(--bb-ease); transform-style: preserve-3d; }
        .flash.flipped .inner { transform: rotateY(180deg); }
        .face { position: absolute; inset: 0; backface-visibility: hidden; border-radius: var(--bb-radius-lg); padding: 24px 20px; display: grid; place-items: center;
            align-content: center; gap: 14px; text-align: center; box-shadow: var(--bb-shadow); }
        .front { color: #fff; background: linear-gradient(150deg, var(--k), color-mix(in srgb, var(--k) 55%, #1d2a4d)); }
        .front .icon { font-size: 84px; }
        .front b { font-size: clamp(1.6rem, 7vw, 2.1rem); line-height: 1.3; }
        .front small { opacity: .85; display: inline-flex; align-items: center; gap: 4px; }
        .back { transform: rotateY(180deg); background: var(--bb-elevated); border: 3px solid var(--k); overflow-y: auto; }
        .back .ar { font-family: var(--bb-font-quran); font-size: clamp(1.5rem, 6.5vw, 2rem); line-height: 2; direction: rtl; color: var(--bb-text); }
        .back .latin { font-style: italic; line-height: 1.6; }
        .back .meaning { color: var(--bb-muted); line-height: 1.7; }
        .back small { color: var(--k); font-weight: 700; }
        .bar { display: flex; gap: 10px; align-items: center; }
        .bar .btn.main { flex: 1; justify-content: center; min-height: 52px; font-size: 1.05rem; }
        .bar .icon-btn { width: 52px; height: 52px; border: 1px solid var(--bb-border); flex: none; }
        .count { text-align: center; color: var(--bb-muted); }
        .tools { display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: 6px; }
    `];

    constructor() {
        super();
        this.i = Math.min(Math.max((parseInt(getQuery('n'), 10) || 1) - 1, 0), CARDS.length - 1);
        this.flipped = false;
        this.learnt = store.get('duakids.learnt', []);
    }

    go(i) {
        this.i = (i + CARDS.length) % CARDS.length;
        this.flipped = false;
        setQuery({ n: this.i ? this.i + 1 : null });
        const c = CARDS[this.i];
        saveProgress('duakids', { ar: c.when.ar, en: c.when.en, fr: c.when.fr });
    }

    connectedCallback() {
        super.connectedCallback();
        this.go(this.i);
    }

    learn() {
        const set = new Set(this.learnt);
        set.add(this.i);
        this.learnt = [...set];
        store.set('duakids.learnt', this.learnt);
        this.go(this.i + 1);
    }

    /** The card as text: the duʿa, its reading and meaning, then when it is said and its source. */
    cardText(c, Lg = this.lang) {
        return [c.ar, Lg === 'ar' ? '' : c.latin, pick(c.meaning, Lg), `${pick(c.when, Lg)} · ${this.digitsIn(pick(c.ref, Lg))}`].filter(Boolean).join('\n\n');
    }

    render() {
        const c = CARDS[this.i], Lg = this.lang;
        return html`
            <bb-app-bar app="duakids" home-link="/taallum-bil-bitaqat/"></bb-app-bar>
            <main style="--k:${c.color}">
                ${deckNav('duakids', Lg)}
                <p class="lead">${this.t('lead')}</p>
                <div class="dots">${CARDS.map((x, k) => html`<button class="${k === this.i ? 'on' : ''} ${this.learnt.includes(k) ? 'learnt' : ''}" style="--k:${x.color}"
                    aria-label=${pick(x.when, Lg)} @click=${() => this.go(k)}></button>`)}</div>
                <div class="flash ${this.flipped ? 'flipped' : ''}" role="button" tabindex="0" aria-label=${this.t('tapToFlip')}
                     @click=${() => (this.flipped = !this.flipped)} @keydown=${e => (e.key === 'Enter' || e.key === ' ') && (this.flipped = !this.flipped)}>
                    <div class="inner">
                        <div class="face front">${icon(c.icon)}<b>${pick(c.when, Lg)}</b><small>${icon('touch_app')}${this.t('tapToFlip')}</small></div>
                        <div class="face back">
                            <p class="ar" lang="ar">${c.ar}</p>
                            ${Lg === 'ar' ? '' : html`<p class="latin">${c.latin}</p>`}
                            <p class="meaning">${pick(c.meaning, Lg)}</p>
                            <small>${linkHadith(this.digitsIn(pick(c.ref, Lg)))}</small>
                        </div>
                    </div>
                </div>
                <div class="bar">
                    <button class="icon-btn" @click=${() => this.go(this.i - 1)} title=${this.t('prev')} aria-label=${this.t('prev')}>${icon('chevron_left', 'flip')}</button>
                    <button class="btn main" @click=${() => this.learn()}>${icon('star', this.learnt.includes(this.i) ? 'fill' : '')}${this.t('learnt')}</button>
                    <button class="icon-btn" @click=${() => this.go(this.i + 1)} title=${this.t('next')} aria-label=${this.t('next')}>${icon('chevron_right', 'flip')}</button>
                </div>
                <p class="count">${this.t('learntN', { a: this.num(this.learnt.length), b: this.num(CARDS.length) })}</p>
                <div class="tools">
                    <button class="btn ghost" @click=${() => shareImage({ text: c.ar, sub: Lg === 'ar' ? '' : pick(c.meaning, Lg), ref: `${pick(c.when, Lg)} · ${this.digitsIn(pick(c.ref, Lg))}`, quran: !!c.verse })}>${icon('image')}${this.t('image')}</button>
                    ${c.verse ? html`<button class="btn ghost" @click=${() => this.renderRoot.querySelector('bb-verse-modal').open(c.verse[0], c.verse[1], c.verse[2] || c.verse[1])}>${icon('menu_book')}${this.t('open')}</button>` : ''}
                    <button class="icon-btn" @click=${() => copyText(this.cardText(c))} title=${this.t('copy')} aria-label=${this.t('copy')}>${icon('content_copy')}</button>
                    <button class="icon-btn" @click=${() => copyText(location.href, this.t('linkCopied'))} title=${this.t('copyLink')} aria-label=${this.t('copyLink')}>${icon('link')}</button>
                    <button class="icon-btn" @click=${() => shareContent({ title: pick(c.when, Lg), text: this.cardText(c) })} title=${this.t('share')} aria-label=${this.t('share')}>${icon('share')}</button>
                </div>
            </main>
            <bb-verse-modal></bb-verse-modal>`;
    }
}

customElements.get('duakids-app') || customElements.define('duakids-app', DuakidsApp);
