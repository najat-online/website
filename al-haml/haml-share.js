import { html, css } from '../lib/lit.js';
import { I18nElement, pick } from '../lib/i18n.js';
import { base, icon } from '../lib/ui.js';
import { fetchJson } from '../lib/net.js';
import { refByNumber } from '../lib/verse-links.js';
import { shareImage } from '../lib/share-image.js';
import { copyText } from '../lib/share.js';

// Two small cards of the pregnancy page.
// <haml-duas>: the duas for a child and a pregnancy, one at a time (today's first), to read, copy or share as an image.
//   The verses come from /api/quran (the Uthmani text the site uses, and its English and French), the hadith
//   duas are written here (wording checked in /api/hadith).
// <haml-news>: share the good news as an image, from a verse of glad tidings.
const t = (en, ar, fr) => ({ en, ar, fr });
const API = '/api/quran/editions';
const ED = { ar: 'ara-quranuthmanihaf', en: 'eng-ummmuhammad', fr: 'fra-muhammadhamidul' };

const cache = new Map();
/** One verse in the three languages. */
async function verse(s, a) {
    const get = ed => {
        const k = `${ed}/${s}`;
        if (!cache.has(k)) cache.set(k, fetchJson(`${API}/${ed}/${s}.json`).then(d => d.chapter));
        return cache.get(k);
    };
    const [ar, en, fr] = await Promise.all([get(ED.ar), get(ED.en), get(ED.fr)]);
    return { ar: ar[a - 1].text, en: en[a - 1].text, fr: fr[a - 1].text };
}

const DUAS = [
    { s: 3, a: 38, who: t('Zakariyya, for a child', 'زكريا يسأل الولد', 'Zakariyya, pour un enfant') },
    { s: 21, a: 89, who: t('Zakariyya, alone and old', 'زكريا وقد بقي فردًا', 'Zakariyya, seul et âgé') },
    { s: 37, a: 100, who: t('Ibrahim, for a righteous son', 'إبراهيم يسأل ولدًا صالحًا', 'Ibrahim, pour un fils pieux') },
    { s: 25, a: 74, who: t('The servants of the Most Merciful', 'عباد الرحمن', 'Les serviteurs du Tout Miséricordieux') },
    { s: 14, a: 40, who: t('Ibrahim, for his offspring', 'إبراهيم لذريته', 'Ibrahim, pour sa descendance') },
    { s: 3, a: 35, who: t('The wife of ʿImran, while pregnant', 'امرأة عمران وهي حامل', 'La femme de ʿImran, enceinte') },
    { s: 3, a: 36, who: t('The wife of ʿImran, after the birth', 'امرأة عمران بعد الوضع', 'La femme de ʿImran, après la naissance') },
    { s: 7, a: 189, who: t('The couple, when the pregnancy grew heavy', 'الزوجان لمّا أثقل الحمل', 'Le couple, quand la grossesse devint lourde') },
    { text: 'اللَّهُمَّ رَحْمَتَكَ أَرْجُو، فَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ، وَأَصْلِحْ لِي شَأْنِي كُلَّهُ، لَا إِلَهَ إِلَّا أَنْتَ',
        tr: t('O Allah, Your mercy I hope for, so do not leave me to myself for the blink of an eye, and set right all my affairs; there is no god but You.', '', 'Ô Allah, c’est Ta miséricorde que j’espère ; ne me laisse pas à moi-même le temps d’un clin d’œil, et arrange toutes mes affaires ; il n’y a de dieu que Toi.'),
        who: t('In worry', 'عند الهمّ', 'Dans l’inquiétude'), ref: t('Abu Dawud 5090', 'أبو داود ٥٠٩٠', 'Abou Daoud 5090') },
    { text: 'لَا إِلَهَ إِلَّا اللَّهُ الْعَظِيمُ الْحَلِيمُ، لَا إِلَهَ إِلَّا اللَّهُ رَبُّ الْعَرْشِ الْعَظِيمِ، لَا إِلَهَ إِلَّا اللَّهُ رَبُّ السَّمَوَاتِ وَرَبُّ الْأَرْضِ وَرَبُّ الْعَرْشِ الْكَرِيمِ',
        tr: t('There is no god but Allah, the Mighty, the Forbearing. There is no god but Allah, Lord of the mighty Throne. There is no god but Allah, Lord of the heavens, Lord of the earth and Lord of the noble Throne.', '', 'Il n’y a de dieu qu’Allah, l’Immense, le Longanime. Il n’y a de dieu qu’Allah, Seigneur du Trône immense. Il n’y a de dieu qu’Allah, Seigneur des cieux, Seigneur de la terre et Seigneur du noble Trône.'),
        who: t('In the pains of birth', 'في الطلق والكرب', 'Dans les douleurs'), ref: t('Bukhari 6346', 'البخاري ٦٣٤٦', 'Boukhari 6346') },
    { text: 'أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ',
        tr: t('I seek refuge in the perfect words of Allah from the evil of what He created.', '', 'Je cherche refuge dans les paroles parfaites d’Allah contre le mal de ce qu’Il a créé.'),
        who: t('Protection, morning and evening', 'تحصين في الصباح والمساء', 'Protection, matin et soir'), ref: t('Muslim 2708', 'مسلم ٢٧٠٨', 'Mouslim 2708') }
];

const NEWS = [
    { s: 42, a: 49, label: t('He gives to whom He wills', 'يهب لمن يشاء', 'Il donne à qui Il veut') },
    { s: 19, a: 7, label: t('Glad tidings of a boy', 'البشرى بغلام', 'L’annonce d’un garçon') },
    { s: 25, a: 74, label: t('A comfort to our eyes', 'قرة أعين', 'Une joie pour nos yeux') }
];

const dayOfYear = () => Math.floor((Date.now() - Date.UTC(new Date().getFullYear(), 0, 1)) / 86400000);

const styles = css`
    .card { padding: 16px; display: grid; gap: 12px; }
    .who { color: var(--app-color, var(--bb-accent)); font-weight: 600; font-size: .9rem; }
    .ar { font-family: var(--bb-font-quran); font-size: calc(1.35rem * var(--bb-text-scale, 1)); line-height: 2.1; direction: rtl; text-align: center; margin: 0; }
    .ar.h { font-family: var(--bb-font-ar); font-size: calc(1.15rem * var(--bb-text-scale, 1)); }
    .tr { color: var(--bb-muted); line-height: 1.7; margin: 0; }
    .ref { color: var(--bb-muted); font-size: .85rem; }
    .row { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; justify-content: space-between; }
    .row .grow { flex: 1; text-align: center; color: var(--bb-muted); font-size: .85rem; }
    .chips { display: flex; flex-wrap: wrap; gap: 8px; }
`;

export class HamlDuas extends I18nElement {
    static properties = { i: { state: true }, item: { state: true } };
    static styles = [base, styles];
    static strings = {
        en: { prev: 'Previous', next: 'Next', copy: 'Copy', image: 'Share as image', of: '{a} of {b}' },
        ar: { prev: 'السابق', next: 'التالي', copy: 'نسخ', image: 'شارك صورة', of: '{a} من {b}' },
        fr: { prev: 'Précédent', next: 'Suivant', copy: 'Copier', image: 'Partager en image', of: '{a} sur {b}' }
    };

    constructor() {
        super();
        this.i = dayOfYear() % DUAS.length;   // today's dua first
    }

    connectedCallback() { super.connectedCallback(); this.load(); }

    async load() {
        const d = DUAS[this.i];
        if (d.text) { this.item = { ar: d.text, tr: d.tr, hadith: true }; return; }
        this.item = null;
        try {
            const v = await verse(d.s, d.a);
            this.item = { ar: v.ar, tr: { en: v.en, fr: v.fr, ar: '' } };
        } catch { this.item = { ar: '', tr: t('', '', '') }; }
    }

    go(step) { this.i = (this.i + step + DUAS.length) % DUAS.length; this.load(); }

    ref() {
        const d = DUAS[this.i];
        return d.ref ? pick(d.ref, this.lang) : refByNumber(d.s, d.a, d.a, this.lang);
    }

    render() {
        const d = DUAS[this.i], it = this.item, L = this.lang;
        const tr = it && L !== 'ar' ? pick(it.tr, L) : '';
        return html`<div class="card">
            <span class="who">${pick(d.who, L)}</span>
            ${it ? html`<p class="ar ${it.hadith ? 'h' : ''}">${it.ar}</p>${tr ? html`<p class="tr">${tr}</p>` : ''}` : html`<p class="tr">…</p>`}
            <span class="ref">${this.ref()}</span>
            <div class="row">
                <button class="icon-btn" @click=${() => this.go(-1)} aria-label=${this.t('prev')}>${icon(L === 'ar' ? 'chevron_right' : 'chevron_left')}</button>
                <span class="grow">${this.t('of', { a: this.num(this.i + 1), b: this.num(DUAS.length) })}</span>
                <button class="icon-btn" @click=${() => this.go(1)} aria-label=${this.t('next')}>${icon(L === 'ar' ? 'chevron_left' : 'chevron_right')}</button>
            </div>
            <div class="chips">
                <button class="chip" ?disabled=${!it} @click=${() => copyText(`${it.ar}${tr ? `\n\n${tr}` : ''}\n— ${this.ref()}`)}>${icon('content_copy')}${this.t('copy')}</button>
                <button class="chip" ?disabled=${!it} @click=${() => shareImage({ text: it.ar, sub: tr, ref: this.ref(), quran: !it.hadith })}>${icon('image')}${this.t('image')}</button>
            </div>
        </div>`;
    }
}

export class HamlNews extends I18nElement {
    static styles = [base, styles];
    static strings = {
        en: { pick: 'Share the news with family, with a verse of glad tidings:' },
        ar: { pick: 'شارك الخبر مع أهلك بآية بشرى:' },
        fr: { pick: 'Partagez la nouvelle avec la famille, par un verset de bonne annonce :' }
    };

    async share(n) {
        const v = await verse(n.s, n.a);
        shareImage({ text: v.ar, sub: this.lang === 'ar' ? '' : v[this.lang], ref: refByNumber(n.s, n.a, n.a, this.lang), quran: true });
    }

    render() {
        return html`<div class="card">
            <span class="tr">${this.t('pick')}</span>
            <div class="chips">${NEWS.map(n => html`<button class="chip" @click=${() => this.share(n)}>${icon('image')}${pick(n.label, this.lang)}</button>`)}</div>
        </div>`;
    }
}

customElements.get('haml-duas') || customElements.define('haml-duas', HamlDuas);
customElements.get('haml-news') || customElements.define('haml-news', HamlNews);
