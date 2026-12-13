import { html, svg, css } from '../lib/lit.js';
import { richText, loadSurahs, verseStyles } from '../lib/verse-links.js';
import { I18nElement, pick } from '../lib/i18n.js';
import { base, icon } from '../lib/ui.js';
import { saveProgress } from '../lib/store.js';
import { appById } from '../lib/apps.js';
import { coverControls } from '../lib/cover.js';
import '../lib/verse-modal.js';
import '../lib/verse-quote.js';

// The names as they are (الأسماء كما هي): mahjuba, munaqqaba, safira, mutabarrija, back to what they mean in the
// Arabic language and the Quran. The outline follows a reel by «ومضة» (the question, the names, the Quran, what
// happened to our minds, the summary); the text is our own, with its sources. The names are a matter of language;
// the ruling on covering the face is a separate question on which the schools differ, and the page says so.

const t = (en, ar, fr) => ({ en, ar, fr });

/** The four figures, from the most covered to the least; root: the three letters and their meaning. */
const KINDS = [
    {
        id: 'mahjuba', ar: 'محجّبة', tr: t('mahjuba', 'محجّبة', 'mahjouba'),
        root: 'ح ج ب', rootMeaning: t('to bar, to screen', 'المنع والستر', 'empêcher, voiler'),
        meaning: t('From hijab, whose root means to bar and to screen: in the language she is the woman screened from sight, of whom nothing is seen. In the Quran: “ask them from behind a screen (hijab)” (33:53).',
            'من الحجاب، وأصل «الحَجْب» المنع والستر؛ فالمحجّبة في اللغة هي المستورة الممنوعة عن الأنظار، التي لا يُرى منها شيء. وفي القرآن: ﴿فَاسْأَلُوهُنَّ مِن وَرَاءِ حِجَابٍ﴾ (الأحزاب: ٥٣).',
            'De hijab, dont la racine signifie empêcher et voiler : dans la langue, c’est la femme soustraite aux regards, dont rien n’est vu. Dans le Coran : « demandez-le-leur derrière un voile (hijab) » (33:53).')
    },
    {
        id: 'munaqqaba', ar: 'منقّبة', tr: t('munaqqaba', 'منقّبة', 'mounaqqaba'),
        root: 'ن ق ب', rootMeaning: t('an opening in a thing', 'الفتحة في الشيء', 'une ouverture dans une chose'),
        meaning: t('From niqab, from naqb, a hole or opening: she covers her face and shows her eyes through an opening. The niqab was known in the Prophet’s ﷺ time: “The woman in ihram does not wear the niqab nor gloves” (Bukhari 1838).',
            'من النقاب، و«النَّقْب» الثَّقب والفتحة؛ فهي التي سترت وجهها وأبدت عينيها من فتحة. وكان النقاب معروفاً في عهد النبي ﷺ: «وَلَا تَنْتَقِبِ الْمَرْأَةُ الْمُحْرِمَةُ، وَلَا تَلْبَسِ الْقُفَّازَيْنِ» (البخاري ١٨٣٨).',
            'De niqab, de naqb, un trou, une ouverture : elle couvre son visage et montre ses yeux par une ouverture. Le niqab était connu au temps du Prophète ﷺ : « La femme en ihram ne porte ni niqab ni gants » (Boukhari 1838).')
    },
    {
        id: 'safira', ar: 'سافرة', tr: t('safira', 'سافرة', 'safira'),
        root: 'س ف ر', rootMeaning: t('to uncover', 'الكشف', 'découvrir'),
        meaning: t('From safr, to uncover, as dawn “uncovers” (asfara) when it shines: she is the woman who uncovers her face. In the Quran: “by the dawn when it brightens (asfara)” (74:34), “faces that day bright (musfira)” (80:38).',
            'من «السَّفْر» وهو الكشف، ومنه أسفر الصبح إذا أضاء وانكشف؛ فالسافرة هي التي كشفت وجهها. وفي القرآن: ﴿وَالصُّبْحِ إِذَا أَسْفَرَ﴾ (المدثر: ٣٤)، ﴿وُجُوهٌ يَوْمَئِذٍ مُّسْفِرَةٌ﴾ (عبس: ٣٨).',
            'De safr, découvrir, comme l’aube « se découvre » (asfara) quand elle luit : c’est la femme qui découvre son visage. Dans le Coran : « par l’aube quand elle s’éclaire (asfara) » (74:34), « des visages, ce jour-là, rayonnants (musfira) » (80:38).')
    },
    {
        id: 'mutabarrija', ar: 'متبرّجة', tr: t('mutabarrija', 'متبرّجة', 'moutabarrija'),
        root: 'ب ر ج', rootMeaning: t('to stand out, to show', 'البروز والظهور', 'ressortir, paraître'),
        meaning: t('From buruj, standing out and showing (a tower, burj, is named for it): tabarruj is a woman showing her adornment and her charms to men. Lisan al-Arab says: “tabarrajat al-marʾa: she showed her face”, and also: the beauty of her neck and face. The word is Quranic (33:33, 24:60).',
            'من «البُرُوج» وهو البروز والظهور، ومنه سُمّي البُرج لظهوره؛ والتبرّج إظهار المرأة زينتها ومحاسنها للرجال. وفي لسان العرب: «تبرّجت المرأة: أظهرت وجهها»، وقيل: إذا أظهرت محاسن جِيدها ووجهها. والكلمة قرآنية (الأحزاب: ٣٣، النور: ٦٠).',
            'De buruj, ressortir, paraître (la tour, burj, en tient son nom) : le tabarruj, c’est la femme qui montre sa parure et ses charmes aux hommes. Le Lisan al-ʿArab dit : « tabarrajat al-marʾa : elle montra son visage », et aussi : la beauté de son cou et de son visage. Le mot est coranique (33:33, 24:60).')
    }
];

/** How common speech shifted the names a step down: the label each figure often gets today. */
const TODAY = { mahjuba: '؟', munaqqaba: 'محجّبة', safira: 'منقّبة', mutabarrija: 'سافرة' };

const CLOTH = 'var(--cloth)';
const FACE = 'var(--face)';
/** The figures, drawn in plain silhouette (no features). */
const FIGURES = {
    mahjuba: svg`<path d="M60 8C33 8 24 38 21 70L8 132h104L99 70C96 38 87 8 60 8Z" fill=${CLOTH}/>`,
    munaqqaba: svg`<path d="M60 8C33 8 24 38 21 70L8 132h104L99 70C96 38 87 8 60 8Z" fill=${CLOTH}/><rect x="41" y="44" width="38" height="8" rx="4" fill=${FACE}/>`,
    safira: svg`<path d="M60 14C34 14 26 40 25 64L12 132h96L95 64C94 40 86 14 60 14Z" fill=${CLOTH}/><ellipse cx="60" cy="54" rx="17" ry="22" fill=${FACE}/>`,
    mutabarrija: svg`<path d="M24 132l8-30c4-10 14-14 28-14s24 4 28 14l8 30Z" fill=${CLOTH}/><rect x="52" y="70" width="16" height="22" fill=${FACE}/><path d="M60 12C38 12 30 32 31 56c1 18-6 34-12 46 10-2 16-12 18-26l2-20c0-14 8-28 21-28s21 14 21 28l2 20c2 14 8 24 18 26-6-12-13-28-12-46C90 32 82 12 60 12Z" fill=${CLOTH}/><ellipse cx="60" cy="52" rx="17" ry="22" fill=${FACE}/>`
};
const figure = id => html`<svg viewBox="0 0 120 140" aria-hidden="true">${FIGURES[id]}</svg>`;

const shuffle = a => {
    const r = [...a];
    for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; }
    return r.every((x, i) => x === a[i]) ? shuffle(a) : r;
};

export class HijabApp extends I18nElement {
    static properties = {
        picks: { state: true },
        selected: { state: true },
        checked: { state: true },
        labels: { state: true },
        today: { state: true }
    };

    static strings = {
        en: {
            lead: 'Four figures, four names. Before reading on, give each figure its name.',
            s1: 'The question', s2: 'The names as they are', s3: 'From the Quran', s4: 'What happened to our minds?', s5: 'In short',
            game: 'Tap a figure, then the name that fits it.', check: 'Check', again: 'Again', answer: 'Show the answers',
            score: '{a} of 4 right', allRight: 'All four right: these are the names as the Arabs used them.',
            ask: 'Why is a woman who shows her face so often called “mahjuba”? Let us take the names back to their origin, as the Arabs knew them and as the religion used them.',
            root: 'Root',
            quran1: 'Tabarruj is a word of the Quran. The verse addressed first to the Mothers of the Believers:',
            quran2: 'And the believing women are told to draw their head-covers over their chests and not to show their adornment except what appears of it (24:31), and to draw their outer garments over themselves (33:59).',
            fiqhTitle: 'What the scholars said about the face',
            fiqh: 'The scholars differed about covering the face. Many, among them the Hanafi and Maliki schools, hold that the face and hands are not ʿawra and that covering them is a virtue, required when temptation is feared; others, among them the Hanbali school and many Shafiʿis, hold that covering is obligatory. They agree that the niqab is part of the religion, that tabarruj is forbidden, and that the words keep their meaning: the name describes what is seen; the ruling is a separate question.',
            mind1: 'Year after year, an advert, a series, a clip, a thousand times over, gave the name “mahjuba” to a woman whose face is uncovered.',
            mind2: 'The mind keeps what is repeated, not what is right, until we name before we think. The religion did not change and the language did not change: what changed was our eye.',
            mind3: 'Each time what we see goes down a step, the names go down a step with it; and when a name grows lighter, its weight in the heart grows lighter too.',
            lang: 'In the language', common: 'As often said today', fallen: 'fell off the line',
            end1: 'Give the names back their meanings, and things get back their true size.',
            end2: 'Then look at the four figures again and ask yourself, between you and Allah: where am I? It is a question for oneself, not a verdict on others.',
            source: 'The outline follows a reel by «ومضة»; the text is our own, with its sources.'
        },
        ar: {
            lead: 'أربع صور وأربعة أسماء. قبل أن تقرئي، سمّي كل صورة باسمها.',
            s1: 'السؤال', s2: 'الأسماء كما هي', s3: 'من القرآن', s4: 'ماذا حدث لعقولنا؟', s5: 'الخلاصة',
            game: 'اضغطي على صورة، ثم على الاسم الذي يناسبها.', check: 'تحقّقي', again: 'أعيدي', answer: 'أظهري الأجوبة',
            score: '{a} من ٤ صحيحة', allRight: 'الأربعة صحيحة: هذه هي الأسماء كما استعملها العرب.',
            ask: 'لماذا صارت التي تكشف وجهها تُسمّى في الغالب «محجّبة»؟ لنُعِد الأسماء إلى أصلها: كما عرفتها العرب، وكما جاء بها الدين.',
            root: 'الجذر',
            quran1: 'والتبرّج كلمة قرآنية، في الآية التي خوطبت بها أمهات المؤمنين أولاً:',
            quran2: 'وأُمرت المؤمنات أن يضربن بخُمُرهن على جيوبهن ولا يبدين زينتهن إلا ما ظهر منها (النور: ٣١)، وأن يُدنين عليهن من جلابيبهن (الأحزاب: ٥٩).',
            fiqhTitle: 'ما قاله العلماء في الوجه',
            fiqh: 'اختلف العلماء في ستر الوجه: فذهب كثير منهم، ومنهم الحنفية والمالكية، إلى أن الوجه والكفين ليسا بعورة وأن سترهما فضيلة، ويجب عند خوف الفتنة؛ وذهب آخرون، ومنهم الحنابلة وكثير من الشافعية، إلى وجوب ستره. واتفقوا على أن النقاب من الدين، وأن التبرّج محرّم، وأن الألفاظ تبقى على معانيها: فالاسم يصف ما يُرى، والحكم مسألة أخرى.',
            mind1: 'سنةً بعد سنة، إعلانٌ ومسلسلٌ ومقطع، ألف مرة، يُسمّي كاشفة الوجه «محجّبة».',
            mind2: 'والعقل يحفظ ما يتكرّر لا ما يصحّ، حتى صرنا نُسمّي قبل أن نفكّر. لم يتغيّر الدين، ولم تتغيّر اللغة؛ الذي تغيّر هو أعيننا.',
            mind3: 'وكلما نزل الواقع درجة نزلت معه الأسماء درجة؛ وإذا خفّ الاسم خفّ معه الحكم في القلب.',
            lang: 'في اللغة', common: 'كما يُقال اليوم غالباً', fallen: 'سقطت من الحبل',
            end1: 'أعيدي للأسماء معانيها، تَعُد للأشياء أحجامها الحقيقية.',
            end2: 'ثم انظري إلى الصور الأربع مرة أخرى، واسألي نفسك فيما بينك وبين الله: أين أنا؟ هو سؤال للنفس، لا حكمٌ على الآخرين.',
            source: 'المخطط من مقطع لـ«ومضة»، والنص من تحريرنا مع مصادره.'
        },
        fr: {
            lead: 'Quatre silhouettes, quatre noms. Avant de lire la suite, donnez à chacune son nom.',
            s1: 'La question', s2: 'Les noms tels qu’ils sont', s3: 'Dans le Coran', s4: 'Qu’est-il arrivé à nos esprits ?', s5: 'En bref',
            game: 'Touchez une silhouette, puis le nom qui lui convient.', check: 'Vérifier', again: 'Recommencer', answer: 'Voir les réponses',
            score: '{a} sur 4 justes', allRight: 'Les quatre justes : ce sont les noms tels que les Arabes les employaient.',
            ask: 'Pourquoi appelle-t-on si souvent « mahjouba » une femme qui montre son visage ? Revenons à l’origine des noms, tels que les Arabes les connaissaient et que la religion les a employés.',
            root: 'Racine',
            quran1: 'Le tabarruj est un mot du Coran, dans le verset adressé d’abord aux Mères des croyants :',
            quran2: 'Et il est dit aux croyantes de rabattre leur voile sur leur poitrine et de ne montrer de leur parure que ce qui en paraît (24:31), et de ramener sur elles leurs grands voiles (33:59).',
            fiqhTitle: 'Ce que les savants ont dit du visage',
            fiqh: 'Les savants ont divergé sur le fait de couvrir le visage. Beaucoup, dont les écoles hanafite et malikite, tiennent que le visage et les mains ne sont pas ʿawra et que les couvrir est un mérite, obligatoire quand on craint la tentation ; d’autres, dont l’école hanbalite et nombre de chaféites, tiennent que le couvrir est obligatoire. Ils s’accordent pour dire que le niqab fait partie de la religion, que le tabarruj est interdit, et que les mots gardent leur sens : le nom décrit ce qui se voit ; le statut est une autre question.',
            mind1: 'Année après année, une publicité, une série, une vidéo, mille fois, ont donné le nom de « mahjouba » à une femme au visage découvert.',
            mind2: 'L’esprit retient ce qui se répète, non ce qui est juste, au point que nous nommons avant de réfléchir. La religion n’a pas changé, la langue non plus : c’est notre regard qui a changé.',
            mind3: 'Chaque fois que ce que nous voyons descend d’un degré, les noms descendent d’un degré avec lui ; et quand un nom s’allège, son poids dans le cœur s’allège aussi.',
            lang: 'Dans la langue', common: 'Comme on le dit souvent aujourd’hui', fallen: 'tombé du fil',
            end1: 'Rendez aux noms leur sens, et les choses retrouvent leur vraie taille.',
            end2: 'Puis regardez à nouveau les quatre silhouettes et demandez-vous, entre vous et Allah : où suis-je ? C’est une question pour soi, pas un jugement sur les autres.',
            source: 'Le plan suit une vidéo de « ومضة » ; le texte est le nôtre, avec ses sources.'
        }
    };

    static styles = [base, coverControls, verseStyles, css`
        :host { display: block; min-height: 100vh; --cloth: #23232b; --face: #f4efe6; --mark: #c8962e; }
        :host-context([data-theme="dark"]) { --cloth: #d9d4e4; --face: #2a2a33; }
        main { max-width: var(--bb-max); margin: 0 auto; padding: 18px var(--bb-gutter) var(--bb-page-end); display: grid; grid-template-columns: minmax(0, 1fr); gap: 22px; }
        section { display: grid; gap: 14px; }
        h2 { margin: 0; font-size: var(--bb-h2, 1.05rem); display: flex; align-items: center; gap: 10px; }
        h2 .n { display: inline-grid; place-items: center; width: 28px; height: 28px; border-radius: 999px; background: var(--bb-primary-soft); color: var(--bb-primary); font-size: .85rem; }
        p { margin: 0; line-height: 1.85; }
        .muted { color: var(--bb-muted); }
        .big { font-size: 1.15rem; font-weight: 600; }

        .line { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px; position: relative; padding-bottom: 4px; }
        .line::after { content: ''; position: absolute; inset-inline: 0; top: calc(100% - 52px); height: 1px; background: var(--bb-border); z-index: 0; }
        .fig { display: grid; justify-items: center; gap: 8px; background: none; border: 0; padding: 6px 2px; cursor: pointer; color: inherit; font: inherit; border-radius: var(--bb-radius-sm); position: relative; z-index: 1; }
        .fig:disabled { cursor: default; }
        .fig svg { width: min(100%, 110px); height: auto; }
        .fig[aria-pressed="true"] { background: var(--bb-primary-soft); }
        .tag { min-width: 84%; min-height: 38px; display: inline-grid; place-items: center; padding: 4px 8px; border-radius: 8px; border: 1px dashed var(--bb-border); background: var(--bb-elevated); font-family: var(--bb-font-ar); font-weight: 700; font-size: 1.05rem; }
        .tag.filled { border-style: solid; }
        .tag.ok { border-color: var(--bb-success); color: var(--bb-success); }
        .tag.ko { border-color: var(--bb-danger); color: var(--bb-danger); }
        .tag.shift { border-color: var(--mark); color: var(--mark); }
        .labels { display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; }
        .labels .chip { font-family: var(--bb-font-ar); font-size: 1.05rem; font-weight: 700; }
        .labels .chip[disabled] { opacity: .35; }
        .row { display: flex; flex-wrap: wrap; gap: 10px; justify-content: center; align-items: center; }

        .names { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 300px), 1fr)); gap: 12px; }
        .kind { padding: 16px; display: grid; grid-template-columns: 72px minmax(0, 1fr); gap: 14px; align-items: start; }
        .kind svg { width: 72px; height: auto; }
        .kind h3 { margin: 0 0 4px; font-family: var(--bb-font-ar); font-size: 1.4rem; display: flex; align-items: baseline; gap: 8px; flex-wrap: wrap; }
        .kind h3 small { font-family: var(--bb-font); font-size: .82rem; font-weight: 500; color: var(--bb-muted); }
        .root { display: inline-flex; gap: 6px; align-items: center; padding: 2px 10px; border-radius: 999px; background: var(--bb-text); color: var(--bb-bg); font-size: .8rem; margin-bottom: 8px; }
        .root b { font-family: var(--bb-font-ar); letter-spacing: .15em; }
        .kind p { font-size: .95rem; }

        .note { padding: 16px; display: grid; gap: 8px; border-inline-start: 3px solid var(--mark); }
        .note h3 { margin: 0; font-size: 1rem; display: flex; gap: 8px; align-items: center; }
        .switch .seg { width: min(100%, 460px); margin: 0 auto; }
        .fallen { justify-self: start; transform: rotate(-8deg); font-family: var(--bb-font-ar); font-weight: 700; padding: 4px 12px; border: 1px solid var(--bb-border); border-radius: 8px; background: var(--bb-elevated); }
        .fallen small { font-family: var(--bb-font); font-weight: 500; color: var(--bb-muted); margin-inline-start: 6px; }
        .end { text-align: center; padding: 22px 16px; display: grid; gap: 10px; }
        .end .big { font-family: var(--bb-font-ar); font-size: 1.35rem; }
        .end .where { font-family: var(--bb-font-ar); font-size: 2rem; font-weight: 800; }
        .end .where span { background: color-mix(in srgb, var(--mark) 30%, transparent); padding: 0 10px; border-radius: 6px; }
    `];

    constructor() {
        super();
        this.reset();
        this.today = false;
    }

    connectedCallback() {
        super.connectedCallback();
        loadSurahs().then(() => this.requestUpdate(), () => {});
        saveProgress('hijab', appById('hijab').name);
    }

    reset() {
        this.picks = {};
        this.selected = KINDS[0].id;
        this.checked = false;
        this.labels = shuffle(KINDS.map(k => k.id));
    }

    /** Give the selected figure a name, then move to the next figure without one. */
    assign(labelId) {
        const picks = { ...this.picks };
        for (const k of Object.keys(picks)) if (picks[k] === labelId) delete picks[k];
        picks[this.selected] = labelId;
        this.picks = picks;
        const next = KINDS.find(k => !picks[k.id]);
        if (next) this.selected = next.id;
    }

    render() {
        return html`
            <bb-app-bar app="hijab" langs="ar,en,fr"></bb-app-bar>
            <main @open-verse=${e => this.renderRoot.querySelector('bb-verse-modal').open(e.detail.s, e.detail.from, e.detail.to)}>
                <bb-cover key="hijab" tone="teal" glyph="sell"
                          heading=${pick(appById('hijab').name, this.lang)} kicker=${this.lang === 'ar' ? '' : 'الأسماء كما هي'}
                          hint=${this.t('lead')}></bb-cover>
                ${this.renderGame()}
                ${this.renderNames()}
                ${this.renderQuran()}
                ${this.renderMind()}
                ${this.renderEnd()}
                <p class="muted" style="font-size:.85rem">${this.t('source')}</p>
            </main>
            <bb-verse-modal></bb-verse-modal>`;
    }

    heading(n, key) {
        return html`<h2><span class="n">${this.num(n)}</span>${this.t(key)}</h2>`;
    }

    renderGame() {
        const done = KINDS.every(k => this.picks[k.id]);
        const right = KINDS.filter(k => this.picks[k.id] === k.id).length;
        const used = new Set(Object.values(this.picks));
        return html`
            <section>
                ${this.heading(1, 's1')}
                <p>${this.t('ask')}</p>
                <p class="muted">${this.t('game')}</p>
                <div class="line" dir="rtl">
                    ${KINDS.map(k => {
                        const p = this.picks[k.id];
                        const cls = !p ? '' : !this.checked ? 'filled' : p === k.id ? 'filled ok' : 'filled ko';
                        return html`<button class="fig" ?disabled=${this.checked} aria-pressed=${!this.checked && this.selected === k.id}
                                            aria-label=${p ? KINDS.find(x => x.id === p).ar : '?'} @click=${() => (this.selected = k.id)}>
                            ${figure(k.id)}<span class="tag ${cls}">${p ? KINDS.find(x => x.id === p).ar : ''}</span></button>`;
                    })}
                </div>
                ${this.checked ? html`
                    <p class="big" style="text-align:center">${right === 4 ? this.t('allRight') : this.t('score', { a: this.num(right) })}</p>
                    <div class="row">
                        <button class="btn ghost" @click=${() => this.reset()}>${icon('replay')}${this.t('again')}</button>
                        ${right < 4 ? html`<button class="btn" @click=${() => { this.picks = Object.fromEntries(KINDS.map(k => [k.id, k.id])); }}>${icon('visibility')}${this.t('answer')}</button>` : ''}
                    </div>` : html`
                    <div class="labels">
                        ${this.labels.map(id => html`<button class="chip" ?disabled=${used.has(id)} @click=${() => this.assign(id)}>${KINDS.find(k => k.id === id).ar}</button>`)}
                    </div>
                    <div class="row">
                        <button class="btn" ?disabled=${!done} @click=${() => (this.checked = true)}>${icon('check')}${this.t('check')}</button>
                    </div>`}
            </section>`;
    }

    renderNames() {
        return html`
            <section>
                ${this.heading(2, 's2')}
                <div class="names">
                    ${KINDS.map(k => html`
                        <article class="kind card">
                            ${figure(k.id)}
                            <div>
                                <h3>${k.ar}${this.lang !== 'ar' ? html`<small>${pick(k.tr, this.lang)}</small>` : ''}</h3>
                                <span class="root"><b>${k.root}</b> · ${pick(k.rootMeaning, this.lang)}</span>
                                <p>${richText(pick(k.meaning, this.lang))}</p>
                            </div>
                        </article>`)}
                </div>
            </section>`;
    }

    renderQuran() {
        return html`
            <section>
                ${this.heading(3, 's3')}
                <p>${richText(this.t('quran1'))}</p>
                <bb-verse-quote s="33" from="33" to="33"></bb-verse-quote>
                <p>${richText(this.t('quran2'))}</p>
                <bb-verse-quote s="24" from="31" to="31"></bb-verse-quote>
                <div class="note card">
                    <h3>${icon('balance')}${this.t('fiqhTitle')}</h3>
                    <p>${this.t('fiqh')}</p>
                </div>
            </section>`;
    }

    renderMind() {
        return html`
            <section>
                ${this.heading(4, 's4')}
                <p>${this.t('mind1')}</p>
                <p class="big">${this.t('mind2')}</p>
                <p>${this.t('mind3')}</p>
                <div class="switch">
                    <div class="seg" role="group">
                        <button aria-pressed=${!this.today} @click=${() => (this.today = false)}>${icon('menu_book')}<span>${this.t('lang')}</span></button>
                        <button aria-pressed=${this.today} @click=${() => (this.today = true)}>${icon('campaign')}<span>${this.t('common')}</span></button>
                    </div>
                </div>
                <div class="line" dir="rtl">
                    ${KINDS.map(k => html`<div class="fig">${figure(k.id)}<span class="tag filled ${this.today ? 'shift' : ''}">${this.today ? TODAY[k.id] : k.ar}</span></div>`)}
                </div>
                ${this.today ? html`<span class="fallen">متبرّجة<small>${this.t('fallen')}</small></span>` : ''}
            </section>`;
    }

    renderEnd() {
        return html`
            <section>
                ${this.heading(5, 's5')}
                <div class="end card">
                    <p class="big">${this.t('end1')}</p>
                    <p>${this.t('end2')}</p>
                    <p class="where" lang="ar"><span>أين أنا؟</span></p>
                </div>
            </section>`;
    }
}

customElements.get('hijab-app') || customElements.define('hijab-app', HijabApp);
