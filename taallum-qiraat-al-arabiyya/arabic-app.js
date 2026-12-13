import { html, css } from '../lib/lit.js';
import { I18nElement, pick } from '../lib/i18n.js';
import { base, icon, jumpTo, pinnedRow, SectionSpy } from '../lib/ui.js';
import { copyText, shareContent } from '../lib/share.js';
import { store, saveProgress } from '../lib/store.js';
import { t } from '../lib/guide.js';
import { loadSurahs, refByNumber } from '../lib/verse-links.js';

// Learn to read Arabic: the 28 letters (their four forms, sound and a Quran word), joining, the vowel
// marks, and a quiz on the letters. Plan after niyatapp.com/learn-arabic. Forms are drawn with the
// tatweel (ـ); the six letters that never join the next one have no start or middle form.
const NOJOIN = 'ادذرزو';
const L = [
    ['ا', 'alif', 'ألف', 'a / ā (long)', 'a / â (long)', 'أَحَدٌ', 112, 1],
    ['ب', 'bāʾ', 'باء', 'b, as in “ball”', 'b, comme « bal »', 'بِسْمِ', 1, 1],
    ['ت', 'tāʾ', 'تاء', 't', 't', 'تَبَّتْ', 111, 1],
    ['ث', 'thāʾ', 'ثاء', 'th, as in “think”', 'th anglais de « think »', 'ثَقُلَتْ', 101, 6],
    ['ج', 'jīm', 'جيم', 'j, as in “jam”', 'dj, comme « Djibouti »', 'جَاءَ', 110, 1],
    ['ح', 'ḥāʾ', 'حاء', 'a breathy h from the throat', 'h soufflé du fond de la gorge', 'الْحَمْدُ', 1, 2],
    ['خ', 'khāʾ', 'خاء', 'kh, as in Scottish “loch”', 'kh, comme la jota espagnole', 'خَلَقَ', 96, 1],
    ['د', 'dāl', 'دال', 'd', 'd', 'الدِّينِ', 1, 4],
    ['ذ', 'dhāl', 'ذال', 'th, as in “this”', 'th anglais de « this »', 'ذَٰلِكَ', 2, 2],
    ['ر', 'rāʾ', 'راء', 'a rolled r', 'r roulé', 'رَبِّ', 1, 2],
    ['ز', 'zāy', 'زاي', 'z', 'z', 'زُلْزِلَتِ', 99, 1],
    ['س', 'sīn', 'سين', 's', 's', 'سَبِّحِ', 87, 1],
    ['ش', 'shīn', 'شين', 'sh, as in “ship”', 'ch, comme « chat »', 'شَرِّ', 113, 2],
    ['ص', 'ṣād', 'صاد', 'a heavy s', 's emphatique', 'الصِّرَاطَ', 1, 6],
    ['ض', 'ḍād', 'ضاد', 'a heavy d', 'd emphatique', 'الضَّالِّينَ', 1, 7],
    ['ط', 'ṭāʾ', 'طاء', 'a heavy t', 't emphatique', 'طه', 20, 1],
    ['ظ', 'ẓāʾ', 'ظاء', 'a heavy “th” of “this”', 'dh emphatique', 'ظَهْرَكَ', 94, 3],
    ['ع', 'ʿayn', 'عين', 'a squeeze deep in the throat', 'une contraction au fond de la gorge', 'عَلَّمَ', 96, 4],
    ['غ', 'ghayn', 'غين', 'a gargled g, like the French r', 'r grasseyé, comme le r français', 'الْمَغْضُوبِ', 1, 7],
    ['ف', 'fāʾ', 'فاء', 'f', 'f', 'الْفَلَقِ', 113, 1],
    ['ق', 'qāf', 'قاف', 'a deep k from the back of the throat', 'k profond, du fond de la gorge', 'قُلْ', 112, 1],
    ['ك', 'kāf', 'كاف', 'k', 'k', 'الْكَوْثَرَ', 108, 1],
    ['ل', 'lām', 'لام', 'l', 'l', 'لَمْ', 112, 3],
    ['م', 'mīm', 'ميم', 'm', 'm', 'مَالِكِ', 1, 4],
    ['ن', 'nūn', 'نون', 'n', 'n', 'النَّاسِ', 114, 1],
    ['ه', 'hāʾ', 'هاء', 'h, as in “hat”', 'h expiré, comme en anglais « hat »', 'هُوَ', 112, 1],
    ['و', 'wāw', 'واو', 'w / ū (long)', 'w / oû (long)', 'وَالْعَصْرِ', 103, 1],
    ['ي', 'yāʾ', 'ياء', 'y / ī (long)', 'y / î (long)', 'يَوْمِ', 1, 4]
];
const forms = c => NOJOIN.includes(c) ? [c, '—', '—', 'ـ' + c] : [c, c + 'ـ', 'ـ' + c + 'ـ', 'ـ' + c];

const MARKS = [
    ['بَ', t('Fatha: a short “a” — ba', 'الفتحة: بَ', 'Fatha : un « a » bref — ba')],
    ['بِ', t('Kasra: a short “i” — bi', 'الكسرة: بِ', 'Kasra : un « i » bref — bi')],
    ['بُ', t('Damma: a short “u” — bu', 'الضمة: بُ', 'Damma : un « ou » bref — bou')],
    ['بْ', t('Sukun: no vowel — b', 'السكون: بْ', 'Soukoun : pas de voyelle — b')],
    ['بّ', t('Shadda: the letter doubled — bb', 'الشدة: حرف مضعّف بّ', 'Chadda : la lettre doublée — bb')],
    ['بً بٍ بٌ', t('Tanwin: -an, -in, -un at the end of a word', 'التنوين: بً بٍ بٌ في آخر الكلمة', 'Tanwin : -an, -in, -oun en fin de mot')],
    ['بَا بِي بُو', t('Long vowels: ā, ī, ū — the vowel held for two counts', 'حروف المد: بَا بِي بُو، تُمدّ حركتين', 'Voyelles longues : â, î, oû — tenues deux temps')]
];

const S = {
    title: t('Learn to read Arabic', 'تعلّم قراءة العربية', 'Apprendre à lire l’arabe'),
    lead: t('Four steps to read the Quran’s script: the letters, how they join, the vowel marks, then a quiz. A teacher is still the best way to learn tajwid.',
        'أربع خطوات لقراءة خط القرآن: الحروف، ثم وصلها، ثم الحركات، ثم اختبار. ويبقى المعلّم أفضل طريق لتعلّم التجويد.',
        'Quatre étapes pour lire l’écriture du Coran : les lettres, leur liaison, les voyelles, puis un quiz. Un enseignant reste le meilleur moyen d’apprendre le tajwid.'),
    letters: t('1. The 28 letters', '١. الحروف الثمانية والعشرون', '1. Les 28 lettres'),
    forms: t('Alone · start · middle · end', 'منفرد · أول · وسط · آخر', 'Isolée · début · milieu · fin'),
    families: t('Look-alikes differ only by their dots: ب ت ث ن ي · ج ح خ · د ذ · ر ز · س ش · ص ض · ط ظ · ع غ · ف ق. The heavy letters, said with a full mouth: خ ص ض غ ط ق ظ.',
        'حروف متشابهة لا يفرّقها إلا النقط: ب ت ث ن ي · ج ح خ · د ذ · ر ز · س ش · ص ض · ط ظ · ع غ · ف ق. وحروف التفخيم: خص ضغط قظ.',
        'Les sosies ne diffèrent que par leurs points : ب ت ث ن ي · ج ح خ · د ذ · ر ز · س ش · ص ض · ط ظ · ع غ · ف ق. Les lettres emphatiques, dites bouche pleine : خ ص ض غ ط ق ظ.'),
    joining: t('2. Joining', '٢. الوصل', '2. La liaison'),
    joinText: t('Letters join to the next one in a word, except six that only join from the right: ا د ذ ر ز و. After them the word breaks and the next letter takes its start form.',
        'تتصل الحروف بما بعدها في الكلمة، إلا ستة لا تتصل إلا بما قبلها: ا د ذ ر ز و، وبعدها ينقطع الوصل ويأتي الحرف التالي في صورة أول الكلمة.',
        'Les lettres se lient à la suivante dans un mot, sauf six qui ne se lient qu’à droite : ا د ذ ر ز و. Après elles, le mot se coupe et la lettre suivante prend sa forme de début.'),
    marks: t('3. The vowel marks (harakat)', '٣. الحركات', '3. Les voyelles (harakat)'),
    words: t('5. The most frequent Quran words', '٥. أكثر كلمات القرآن وروداً', '5. Les mots les plus fréquents du Coran'),
    wordsLead: t('Learn these 55 words and you will recognise a large part of every page. The number is about how often the word or its root occurs; tap the verse to read it.', 'تعلّم هذه الكلمات الخمس والخمسين تعرف جزءاً كبيراً من كل صفحة. العدد تقريبي لورود الكلمة أو جذرها؛ اضغط على الآية لقراءتها.', 'Apprenez ces 55 mots et vous reconnaîtrez une bonne part de chaque page. Le nombre indique à peu près combien de fois le mot ou sa racine revient ; touchez le verset pour le lire.'),
    times: t('×', 'مرة', '×'),
    quiz: t('4. Quiz: which letter is this?', '٤. اختبار: ما هذا الحرف؟', '4. Quiz : quelle est cette lettre ?'),
    score: t('Right answers', 'إجابات صحيحة', 'Bonnes réponses'),
    next: t('Next', 'التالي', 'Suivant')
};

// The most frequent words of the Quran (counts are approximate, by root; list after top500words): [word, transliteration, en, fr, count, surah, verse].
const WORDS = [
    ['الله', 'Allāh', 'Allah', 'Allah', 2699, 1, 1],
    ['قال', 'qāla', 'he said', 'il dit', 1722, 7, 151],
    ['كان', 'kāna', 'was, were', 'était', 1361, 4, 96],
    ['رب', 'rabb', 'Lord', 'Seigneur', 976, 1, 2],
    ['إيمان', 'īmān', 'faith', 'foi', 879, 64, 11],
    ['علم', 'ʿilm', 'knowledge', 'savoir', 854, 17, 85],
    ['كفر', 'kufr', 'disbelief', 'mécréance', 525, 2, 6],
    ['يوم', 'yawm', 'day', 'jour', 475, 1, 4],
    ['أرض', 'arḍ', 'earth', 'terre', 461, 2, 284],
    ['قوم', 'qawm', 'people, nation', 'peuple', 383, 71, 2],
    ['آية', 'āyah', 'sign, verse', 'signe, verset', 382, 23, 50],
    ['عذاب', 'ʿadhāb', 'punishment', 'châtiment', 373, 2, 10],
    ['عمل', 'ʿamila', 'to do, deed', 'faire, œuvre', 359, 99, 7],
    ['جعل', 'jaʿala', 'to make', 'faire, rendre', 346, 21, 30],
    ['رحمة', 'raḥmah', 'mercy', 'miséricorde', 339, 7, 156],
    ['ظلم', 'ẓulm', 'injustice, wrong', 'injustice', 315, 41, 46],
    ['نفس', 'nafs', 'soul, self', 'âme, soi', 295, 3, 185],
    ['ذكر', 'dhikr', 'remembrance', 'rappel', 292, 13, 28],
    ['حق', 'ḥaqq', 'truth, right', 'vérité, droit', 287, 17, 81],
    ['جاء', 'jāʾa', 'to come', 'venir', 278, 89, 22],
    ['كتاب', 'kitāb', 'book', 'livre', 261, 2, 2],
    ['أمر', 'amr', 'command, matter', 'ordre, affaire', 248, 3, 154],
    ['ناس', 'nās', 'people, mankind', 'les gens', 241, 114, 1],
    ['شيء', 'shayʾ', 'thing', 'chose', 202, 2, 20],
    ['سمع', 'samʿ', 'hearing', 'ouïe', 185, 2, 7],
    ['خير', 'khayr', 'good', 'bien', 176, 2, 197],
    ['سبيل', 'sabīl', 'way, path', 'voie', 176, 16, 125],
    ['قلب', 'qalb', 'heart', 'cœur', 168, 26, 89],
    ['موت', 'mawt', 'death', 'mort', 165, 3, 185],
    ['بصر', 'baṣar', 'sight', 'vue', 148, 17, 36],
    ['جنة', 'jannah', 'garden, Paradise', 'jardin, Paradis', 147, 2, 82],
    ['نار', 'nār', 'fire', 'feu', 145, 22, 72],
    ['سماء', 'samāʾ', 'sky, heaven', 'ciel', 120, 22, 63],
    ['يد', 'yad', 'hand', 'main', 120, 48, 10],
    ['فضل', 'faḍl', 'favour, grace', 'faveur, grâce', 104, 57, 21],
    ['صبر', 'ṣabr', 'patience', 'patience', 103, 16, 127],
    ['صلاة', 'ṣalāh', 'prayer', 'prière', 99, 2, 43],
    ['عباد', 'ʿibād', 'servants', 'serviteurs', 97, 43, 68],
    ['دين', 'dīn', 'religion, judgement', 'religion, jugement', 92, 109, 6],
    ['ليل', 'layl', 'night', 'nuit', 92, 92, 1],
    ['نصر', 'naṣr', 'help, victory', 'secours, victoire', 92, 110, 1],
    ['وجه', 'wajh', 'face', 'visage', 78, 2, 115],
    ['شكر', 'shukr', 'gratitude', 'gratitude', 75, 34, 13],
    ['حياة', 'ḥayāh', 'life', 'vie', 71, 2, 179],
    ['أمة', 'ummah', 'nation, community', 'communauté', 64, 3, 110],
    ['ماء', 'māʾ', 'water', 'eau', 63, 21, 30],
    ['نهار', 'nahār', 'daytime', 'jour (clarté)', 57, 92, 2],
    ['نور', 'nūr', 'light', 'lumière', 49, 24, 35],
    ['شمس', 'shams', 'sun', 'soleil', 33, 91, 1],
    ['بركة', 'barakah', 'blessing', 'bénédiction', 32, 67, 1],
    ['جهد', 'jahd', 'striving', 'effort', 31, 22, 78],
    ['عدل', 'ʿadl', 'justice', 'justice', 28, 16, 90],
    ['قمر', 'qamar', 'moon', 'lune', 27, 91, 2],
    ['نجم', 'najm', 'star', 'étoile', 13, 53, 1],
    ['طريق', 'ṭarīq', 'road, way', 'chemin', 9, 20, 77]
];

const JOIN = [['ب س م', 'بسم'], ['ر ح م ن', 'رحمن'], ['د ر س', 'درس'], ['ق ل', 'قل'], ['ن و ر', 'نور']];

export class ArabicApp extends I18nElement {
    static properties = { q: { state: true }, picked: { state: true }, score: { state: true } };
    static styles = [base, pinnedRow, css`
        section.card { scroll-margin-top: calc(var(--bb-bar-h) + 62px); }
        .tools { display: flex; justify-content: flex-end; gap: 2px; border-top: 1px solid var(--bb-border); padding-top: 4px; margin-top: 8px; }
        :host { display: block; min-height: 100vh; --c: #56708a; }
        main { max-width: var(--bb-page, 760px); margin: 0 auto; padding: 18px var(--bb-gutter) var(--bb-page-end); display: grid; gap: 16px; }
        section { scroll-margin-top: calc(var(--bb-bar-h) + 62px); }
        .lead, .muted { color: var(--bb-muted); line-height: 1.8; }
        section { padding: 18px; display: grid; gap: 12px; }
        h2 { font-size: var(--bb-h2, 1.05rem); display: flex; align-items: center; gap: 8px; }
        h2 .icon { color: var(--ct); }
        .ar { font-family: var(--bb-font-quran, serif); direction: rtl; }
        .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 160px), 1fr)); gap: 8px; }
        .letter { padding: 12px; border-radius: var(--bb-radius); background: var(--bb-surface); display: grid; gap: 4px; text-align: center; }
        .letter .big { font-size: 2.4rem; line-height: 1.3; color: var(--ct); }
        .letter .forms { font-size: 1.3rem; letter-spacing: .3em; }
        .letter b { font-size: .95rem; }
        .letter small { color: var(--bb-muted); line-height: 1.5; }
        .letter a { color: var(--ct); font-size: .8rem; }
        .letter .word { font-size: 1.5rem; line-height: 1.6; }
        .row { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
        .qwords { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 150px), 1fr)); gap: 8px; }
        .qword { padding: 10px 12px; border-radius: var(--bb-radius); background: var(--bb-surface); display: grid; gap: 2px; text-align: center; }
        .qword .ar { font-size: 1.7rem; color: var(--ct); line-height: 1.5; }
        .qword small { color: var(--bb-muted); }
        .qword a { color: var(--ct); font-size: .8rem; }
        .pill { padding: 8px 14px; border-radius: 999px; background: var(--bb-surface); font-size: 1.3rem; }
        .mark { display: grid; grid-template-columns: 90px 1fr; gap: 12px; align-items: center; }
        .mark .ar { font-size: 1.8rem; text-align: center; color: var(--ct); }
        .quiz { text-align: center; }
        .quiz .big { font-size: 4rem; color: var(--ct); line-height: 1.4; }
        .opts { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; }
        .opts button { min-height: 48px; border-radius: var(--bb-radius-sm); border: 1px solid var(--bb-border); background: var(--bb-surface); color: var(--bb-text); font: inherit; cursor: pointer; }
        .opts button.ok { border-color: var(--bb-success); background: color-mix(in srgb, var(--bb-success) 18%, transparent); }
        .opts button.ko { border-color: var(--bb-danger); background: color-mix(in srgb, var(--bb-danger) 18%, transparent); }
    `];

    constructor() { super(); this.spy = new SectionSpy(this, 'section.card'); this.score = store.get('arabic.score', { ok: 0, all: 0 }); this.newQ(); }
    connectedCallback() { super.connectedCallback(); loadSurahs().then(() => this.requestUpdate()); saveProgress('arabic', { ar: 'تعلّم قراءة العربية', en: 'Learn to read Arabic', fr: 'Apprendre à lire l’arabe' }); }

    newQ() {
        const i = Math.floor(Math.random() * 28), f = forms(L[i][0]).filter(x => x !== '—');
        const opts = new Set([i]);
        while (opts.size < 4) opts.add(Math.floor(Math.random() * 28));
        this.q = { i, shown: f[Math.floor(Math.random() * f.length)], opts: [...opts].sort(() => Math.random() - .5) };
        this.picked = null;
    }

    answer(k) {
        if (this.picked != null) return;
        this.picked = k;
        this.score = { ok: this.score.ok + (k === this.q.i ? 1 : 0), all: this.score.all + 1 };
        store.set('arabic.score', this.score);
    }

    /** Copy link and share for a lesson: the page with #lesson, which opens scrolled to it. */
    tools(id, title) {
        const url = `${location.origin}${location.pathname}#${id}`;
        return html`<div class="tools">
            <button class="icon-btn" @click=${() => copyText(url, this.t('linkCopied'))} title=${this.t('copyLink')} aria-label=${this.t('copyLink')}>${icon('link')}</button>
            <button class="icon-btn" @click=${() => shareContent({ title, url })} title=${this.t('share')} aria-label=${this.t('share')}>${icon('share')}</button>
        </div>`;
    }

    firstUpdated() {
        const id = location.hash.slice(1);
        if (id) setTimeout(() => this.renderRoot.getElementById(id)?.scrollIntoView({ block: 'start' }), 300);
    }

    render() {
        const p = o => pick(o), lang = this.lang, q = this.q;
        const name = l => lang === 'ar' ? l[2] : l[1];
        return html`
            <bb-app-bar app="arabic"></bb-app-bar>
            <main>
                <p class="lead">${p(S.lead)}</p>
                <nav class="toc pinned">
                    ${[['letters', 'abc', S.letters], ['joining', 'link', S.joining], ['marks', 'edit_note', S.marks], ['quiz', 'quiz', S.quiz], ['words', 'translate', S.words]].map(([id, icn, title]) => html`
                        <button class="chip ${this.spy.active === id ? 'on' : ''}" @click=${() => jumpTo(this.renderRoot, id)}>${icon(icn)}${p(title)}</button>`)}
                </nav>
                <section class="card" id="letters">
                    <h2>${icon('abc')}${p(S.letters)}</h2>
                    <p class="muted">${p(S.forms)}</p>
                    <div class="grid">${L.map(l => html`<div class="letter">
                        <span class="big ar">${l[0]}</span>
                        <span class="forms ar">${forms(l[0]).join(' ')}</span>
                        <b>${name(l)}</b>
                        ${lang === 'ar' ? '' : html`<small>${lang === 'fr' ? l[4] : l[3]}</small>`}
                        <span class="ar word">${l[5]}</span>
                        <a href="/al-quran-al-karim/?chapter=${l[6]}&verse=${l[7]}">${refByNumber(l[6], l[7], l[7], this.lang)}</a>
                    </div>`)}</div>
                    <p class="muted">${p(S.families)}</p>
                    ${this.tools('letters', p(S.letters))}
                </section>
                <section class="card" id="joining">
                    <h2>${icon('link')}${p(S.joining)}</h2>
                    <p>${p(S.joinText)}</p>
                    <div class="row">${JOIN.map(([a, b]) => html`<span class="pill ar">${a} ← ${b}</span>`)}</div>
                    ${this.tools('joining', p(S.joining))}
                </section>
                <section class="card" id="marks">
                    <h2>${icon('edit_note')}${p(S.marks)}</h2>
                    ${MARKS.map(([a, d]) => html`<div class="mark"><span class="ar">${a}</span><span>${p(d)}</span></div>`)}
                    ${this.tools('marks', p(S.marks))}
                </section>
                <section class="card quiz" id="quiz">
                    <h2>${icon('quiz')}${p(S.quiz)}</h2>
                    <span class="big ar">${q.shown}</span>
                    <div class="opts">${q.opts.map(k => html`<button class=${this.picked == null ? '' : k === q.i ? 'ok' : k === this.picked ? 'ko' : ''}
                        @click=${() => this.answer(k)}>${name(L[k])}</button>`)}</div>
                    <div class="row" style="justify-content:space-between">
                        <span class="muted">${p(S.score)}: ${this.num(this.score.ok)} / ${this.num(this.score.all)}</span>
                        <button class="btn" @click=${() => this.newQ()}>${icon('arrow_forward')}${p(S.next)}</button>
                    </div>
                </section>
                <section class="card" id="words">
                    <h2>${icon('translate')}${p(S.words)}</h2>
                    <p class="muted">${p(S.wordsLead)}</p>
                    <div class="qwords">${WORDS.map(w => html`<div class="qword">
                        <span class="ar">${w[0]}</span>
                        ${lang === 'ar' ? '' : html`<b>${lang === 'fr' ? w[3] : w[2]}</b><small>${w[1]}</small>`}
                        <small>${this.num(w[4])} ${p(S.times)}</small>
                        <a href="/al-quran-al-karim/?chapter=${w[5]}&verse=${w[6]}">${refByNumber(w[5], w[6], w[6], this.lang)}</a>
                    </div>`)}</div>
                    ${this.tools('words', p(S.words))}
                </section>
            </main>`;
    }
}

customElements.get('arabic-app') || customElements.define('arabic-app', ArabicApp);
