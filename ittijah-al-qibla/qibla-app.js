import { html, css, svg } from '../lib/lit.js';
import { I18nElement } from '../lib/i18n.js';
import { base, icon } from '../lib/ui.js';
import { setQuery, saveProgress } from '../lib/store.js';
import { shareContent } from '../lib/share.js';
import { t } from '../lib/guide.js';
import { currentPosition, savedLocation, rememberLocation, qiblaBearing, distanceToKaaba } from '../lib/geo.js';

const ALIGN_TOLERANCE = 5;

// Under the compass: the qibla in the Quran and the Sunnah, finding it without a compass, and when in doubt.
// Hadith numbers checked in /api/hadith.
const INFO = { sections: [
    {
        id: 'qibla', icon: 'mosque', title: t('The qibla in the Quran and the Sunnah', 'القبلة في القرآن والسنة', 'La qibla dans le Coran et la Sunna'),
        blocks: [
            { verse: [2, 144] },
            { hadith: { text: t('“When you stand for the prayer, make your wudu complete, then face the qibla and say “Allahu akbar”.”', '«إِذَا قُمْتَ إِلَى الصَّلَاةِ فَأَسْبِغِ الْوُضُوءَ، ثُمَّ اسْتَقْبِلِ الْقِبْلَةَ فَكَبِّرْ».', '« Quand tu te lèves pour la prière, fais des ablutions complètes, puis tourne-toi vers la qibla et dis « Allahou akbar ». »'), ref: t('Bukhari 6251, Muslim 397 (Abu Hurayra)', 'البخاري ٦٢٥١، مسلم ٣٩٧ (أبو هريرة)', 'Boukhari 6251, Mouslim 397 (Abou Hourayra)') } },
            { hadith: { text: t('“Whoever prays our prayer, faces our qibla and eats what we slaughter is a Muslim, under the protection of Allah and His Messenger.”', '«مَنْ صَلَّى صَلَاتَنَا، وَاسْتَقْبَلَ قِبْلَتَنَا، وَأَكَلَ ذَبِيحَتَنَا، فَذَلِكَ الْمُسْلِمُ الَّذِي لَهُ ذِمَّةُ اللَّهِ وَذِمَّةُ رَسُولِهِ».', '« Celui qui prie notre prière, se tourne vers notre qibla et mange de nos bêtes égorgées est un musulman, sous la protection d’Allah et de Son Messager. »'), ref: t('Bukhari 391 (Anas)', 'البخاري ٣٩١ (أنس)', 'Boukhari 391 (Anas)') } },
            { p: t('For sixteen or seventeen months in Medina the Muslims faced Jerusalem (Bukhari 399), until the verse came. The people of Quba heard the news in the middle of Fajr and turned round towards the Kaaba as they prayed (Bukhari 403, Muslim 526).', 'صلّى المسلمون بالمدينة ستة عشر أو سبعة عشر شهرًا إلى بيت المقدس (البخاري ٣٩٩) حتى نزلت الآية، فبلغ الخبرُ أهلَ قباء وهم في صلاة الفجر فاستداروا إلى الكعبة وهم يصلّون (البخاري ٤٠٣، مسلم ٥٢٦).', 'Pendant seize ou dix-sept mois à Médine, les musulmans se tournèrent vers Jérusalem (Boukhari 399), jusqu’à la révélation du verset. Les gens de Qouba apprirent la nouvelle au milieu du Fajr et pivotèrent vers la Kaaba en pleine prière (Boukhari 403, Mouslim 526).') }
        ]
    },
    {
        id: 'find', icon: 'wb_sunny', title: t('Finding it without a compass', 'معرفتها بلا بوصلة', 'La trouver sans boussole'),
        blocks: [
            { p: t('Twice a year the sun stands straight above the Kaaba at noon in Mecca. At that moment, wherever it is day, a stick standing upright casts its shadow away from the qibla: face the sun and you face the Kaaba.', 'مرّتين في السنة تتعامد الشمس على الكعبة وقت الظهر بمكة، فكل عود قائم في بلد هو فيه نهار يكون ظلّه في عكس اتجاه القبلة: استقبل الشمس تستقبل الكعبة.', 'Deux fois par an, le soleil est exactement au-dessus de la Kaaba à midi à La Mecque. À cet instant, partout où il fait jour, un bâton vertical projette son ombre à l’opposé de la qibla : fais face au soleil et tu fais face à la Kaaba.') },
            { cards: [
                { icon: 'event', title: t('27–28 May', '٢٧–٢٨ مايو', '27–28 mai'), text: t('About 12:18 Mecca time (09:18 UTC).', 'نحو ١٢:١٨ بتوقيت مكة (٠٩:١٨ بالتوقيت العالمي).', 'Vers 12 h 18, heure de La Mecque (09 h 18 UTC).') },
                { icon: 'event', title: t('15–16 July', '١٥–١٦ يوليو', '15–16 juillet'), text: t('About 12:27 Mecca time (09:27 UTC).', 'نحو ١٢:٢٧ بتوقيت مكة (٠٩:٢٧ بالتوقيت العالمي).', 'Vers 12 h 27, heure de La Mecque (09 h 27 UTC).') }] },
            { tip: t('Mark the direction once at home (a line on the floor, a piece of furniture), and check the mihrab of a nearby mosque.', 'علّم الاتجاه مرة في بيتك (خط على الأرض أو قطعة أثاث)، واستأنس بمحراب مسجد قريب.', 'Marque la direction une fois chez toi (une ligne au sol, un meuble), et vérifie avec le mihrab d’une mosquée proche.') }
        ]
    },
    {
        id: 'doubt', icon: 'help', title: t('When in doubt', 'إذا اشتبهت القبلة', 'En cas de doute'),
        blocks: [
            { list: [
                t('Facing the qibla is a condition of the prayer, for whoever is able.', 'استقبال القبلة شرط لصحة الصلاة مع القدرة.', 'Se tourner vers la qibla est une condition de la prière, pour qui le peut.'),
                t('Far from Mecca, the general direction is enough: “What is between the east and the west is a qibla” (Tirmidhi 342), said to the people of Medina, for whom Mecca lies south.', 'والبعيد عن مكة يكفيه استقبال جهتها: «مَا بَيْنَ الْمَشْرِقِ وَالْمَغْرِبِ قِبْلَةٌ» (الترمذي ٣٤٢)، قاله لأهل المدينة ومكة جنوبهم.', 'Loin de La Mecque, la direction générale suffit : « Ce qui est entre l’est et l’ouest est une qibla » (Tirmidhi 342), dit aux gens de Médine, pour qui La Mecque est au sud.'),
                t('Do your best (ask, look at the sun, use the compass) and pray. If you learn afterwards that you were wrong, your prayer is valid; if you learn during it, turn and carry on.', 'اجتهد (اسأل، انظر إلى الشمس، استعمل البوصلة) وصلِّ، فإن تبيّن الخطأ بعد الصلاة فصلاتك صحيحة، وإن تبيّن في أثنائها فاستدر وأكمل.', 'Fais de ton mieux (demande, regarde le soleil, utilise la boussole) et prie. Si tu apprends ensuite que tu t’es trompé, ta prière est valide ; si tu l’apprends pendant, tourne-toi et continue.'),
                t('On a journey, a voluntary prayer may be prayed on one’s mount or seat, facing wherever it goes, but not the obligatory prayers (Bukhari 1000, Muslim 700).', 'وفي السفر تُصلّى النافلة على الراحلة أو المقعد حيث توجّهت، دون الفريضة (البخاري ١٠٠٠، مسلم ٧٠٠).', 'En voyage, une prière surérogatoire peut se faire sur sa monture ou son siège, quelle que soit sa direction, mais pas les prières obligatoires (Boukhari 1000, Mouslim 700).')] },
            { links: [{ href: '/mawaqit-as-salat/', icon: 'schedule', label: t('Prayer times', 'مواقيت الصلاة', 'Horaires de prière') }, { href: '/salat-al-musafir/', icon: 'flight', label: t('The traveller’s prayer', 'صلاة المسافر', 'La prière du voyageur') }, { href: '/al-masajid-ath-thalatha/', icon: 'mosque', label: t('The three mosques', 'المساجد الثلاثة', 'Les trois mosquées') }] }
        ]
    },
    {
        id: 'prayers', icon: 'nights_stay', title: t('The prayers', 'الصلوات', 'Les prières'),
        blocks: [
            { h: t('The five', 'الصلوات الخمس', 'Les cinq') },
            { links: [
                { href: '/salat-al-fajr/', icon: 'wb_twilight', label: t('Fajr', 'الفجر', 'Fajr') },
                { href: '/salat-adh-dhuhr/', icon: 'light_mode', label: t('Dhuhr', 'الظهر', 'Dhouhr') },
                { href: '/salat-al-asr/', icon: 'wb_sunny', label: t('ʿAsr', 'العصر', 'ʿAsr') },
                { href: '/salat-al-maghrib/', icon: 'wb_twilight', label: t('Maghrib', 'المغرب', 'Maghrib') },
                { href: '/salat-al-isha/', icon: 'bedtime', label: t('ʿIsha', 'العشاء', 'ʿIcha') }] },
            { h: t('Voluntary prayers', 'النوافل', 'Prières surérogatoires') },
            { links: [
                { href: '/as-sunan-ar-rawatib/', icon: 'event_repeat', label: t('The Sunnah prayers', 'السنن الرواتب', 'Les sunnas') },
                { href: '/salat-ad-duha/', icon: 'sunny', label: t('Duha', 'الضحى', 'Douha') },
                { href: '/qiyam-al-layl/', icon: 'mode_night', label: t('Night prayer', 'قيام الليل', 'Prière de la nuit') },
                { href: '/ash-shaf-wal-witr/', icon: 'counter_1', label: t('Shafʿ and Witr', 'الشفع والوتر', 'Chafʿ et Witr') },
                { href: '/tahiyyat-al-masjid/', icon: 'mosque', label: t('Greeting the mosque', 'تحية المسجد', 'Salut de la mosquée') },
                { href: '/rakata-al-wudu/', icon: 'water_drop', label: t('After wudu', 'ركعتا الوضوء', 'Après les ablutions') },
                { href: '/salat-al-istikhara/', icon: 'alt_route', label: t('Istikhara', 'الاستخارة', 'Istikhara') },
                { href: '/salat-at-tawba/', icon: 'undo', label: t('Repentance', 'صلاة التوبة', 'Repentir') }] },
            { links: [{ href: '/taallum-as-salat/', icon: 'school', label: t('Learn the prayer', 'تعلّم الصلاة', 'Apprendre la prière') }] }
        ]
    }
] };

export class QiblaApp extends I18nElement {
    static properties = {
        loc: { state: true },
        heading: { state: true },
        compass: { state: true },
        busy: { state: true },
        problem: { state: true }
    };

    static strings = {
        en: {
            times: 'Prayer times',
            intro: 'Allow location access to find the direction of the Kaaba. Nothing leaves your device.',
            locate: 'Find the Qibla', bearing: '{d}° from North', distance: '{d} km to Makkah',
            startCompass: 'Use the compass', aligned: 'You are facing the Qibla',
            turn: 'Turn until the Kaaba is at the top', noCompass: 'Hold your phone flat. Without a compass, face {d}° clockwise from North.',
            denied: 'Location access was refused.', relocate: 'Update location', calibrate: 'Move your phone in a figure 8 to calibrate.'
        },
        ar: {
            times: 'مواقيت الصلاة',
            intro: 'اسمح بالوصول إلى موقعك لمعرفة اتجاه الكعبة. لا يغادر موقعك جهازك.',
            locate: 'حدّد القبلة', bearing: '{d}° من الشمال', distance: '{d} كم إلى مكة',
            startCompass: 'استخدم البوصلة', aligned: 'أنت متجه إلى القبلة',
            turn: 'استدر حتى تصبح الكعبة في الأعلى', noCompass: 'ضع هاتفك بشكل مسطح. بدون بوصلة، اتجه {d}° مع عقارب الساعة من الشمال.',
            denied: 'تم رفض الوصول إلى الموقع.', relocate: 'تحديث الموقع', calibrate: 'حرّك هاتفك على شكل الرقم 8 للمعايرة.'
        },
        fr: {
            times: 'Horaires de prière',
            intro: "Autorisez l'accès à la position pour trouver la direction de la Kaaba. Rien ne quitte votre appareil.",
            locate: 'Trouver la Qibla', bearing: '{d}° depuis le Nord', distance: '{d} km jusqu’à La Mecque',
            startCompass: 'Utiliser la boussole', aligned: 'Vous êtes face à la Qibla',
            turn: "Tournez jusqu'à ce que la Kaaba soit en haut", noCompass: 'Tenez le téléphone à plat. Sans boussole, orientez-vous à {d}° depuis le Nord, sens horaire.',
            denied: "L'accès à la position a été refusé.", relocate: 'Actualiser la position', calibrate: 'Faites un 8 avec le téléphone pour calibrer.'
        }
    };

    static styles = [base, css`
        :host { display: block; min-height: 100vh; --c: #35928a; }
        main { padding-bottom: 12px !important; }
        .info { max-width: 720px; margin: 0 auto; padding: 0 var(--bb-gutter) 48px; text-align: start; }
        /* The guide follows the tool: no end-of-page space between them. */
        main:has(+ .info) { padding-bottom: 8px; }
        main { max-width: 520px; margin: 0 auto; padding: 18px var(--bb-gutter) 48px; display: flex; flex-direction: column; align-items: center; gap: 18px; text-align: center; }
        .dial {
            position: relative;
            width: min(84vw, 360px);
            aspect-ratio: 1;
        }
        .dial svg { width: 100%; height: 100%; overflow: visible; }
        .rose { transition: transform .25s linear; transform-origin: 180px 180px; }
        .face { fill: var(--bb-elevated); stroke: var(--bb-border); stroke-width: 2; }
        .tick { stroke: var(--bb-muted); stroke-width: 1.5; }
        .tick.major { stroke: var(--bb-text); stroke-width: 2.5; }
        .card-l { fill: var(--bb-muted); font: 600 16px var(--bb-font); text-anchor: middle; dominant-baseline: middle; }
        .card-l.n { fill: var(--c); font-weight: 700; }
        .needle { stroke: var(--c); stroke-width: 5; stroke-linecap: round; }
        .kaaba { fill: #161616; stroke: #fff; stroke-width: 1; }
        .kaaba-band { fill: var(--bb-accent); }
        .marker { fill: var(--bb-primary); }
        .aligned .face { fill: color-mix(in srgb, var(--bb-primary) 14%, var(--bb-elevated)); stroke: var(--bb-primary); }
        .big { font-size: 2.6rem; font-weight: 700; font-variant-numeric: tabular-nums; line-height: 1; }
        .muted { color: var(--bb-muted); }
        .status { font-weight: 600; display: inline-flex; gap: 8px; align-items: center; }
        .status.ok { color: var(--bb-primary); }
        .row { display: flex; gap: 8px; flex-wrap: wrap; justify-content: center; }
        .problem { color: var(--ct); }
    `];

    constructor() {
        super();
        this.loc = savedLocation();
        this.heading = null;
        this.compass = false;
        this.busy = false;
        this.problem = '';
        this._onOrient = this._onOrient.bind(this);
    }

    disconnectedCallback() {
        removeEventListener('deviceorientationabsolute', this._onOrient);
        removeEventListener('deviceorientation', this._onOrient);
        super.disconnectedCallback();
    }

    willUpdate(changed) {
        if (changed.has('loc') && this.loc) {
            setQuery({ lat: this.loc.lat.toFixed(3), lng: this.loc.lng.toFixed(3) });
            saveProgress('qibla', this.loc.label || `${Math.round(qiblaBearing(this.loc.lat, this.loc.lng))}°`);
        }
    }

    async locate() {
        this.busy = true;
        this.problem = '';
        try {
            const pos = await currentPosition();
            this.loc = { ...pos, label: this.loc?.label && this.loc.lat === pos.lat ? this.loc.label : '' };
            rememberLocation(this.loc);
        } catch {
            this.problem = this.t('denied');
        } finally {
            this.busy = false;
        }
    }

    async startCompass() {
        // iOS asks for permission, and only from a user gesture.
        const DOE = window.DeviceOrientationEvent;
        if (DOE && typeof DOE.requestPermission === 'function') {
            try {
                if (await DOE.requestPermission() !== 'granted') return;
            } catch {
                return;
            }
        }
        this.compass = true;
        if ('ondeviceorientationabsolute' in window) addEventListener('deviceorientationabsolute', this._onOrient);
        else addEventListener('deviceorientation', this._onOrient);
    }

    _onOrient(e) {
        let h = null;
        if (typeof e.webkitCompassHeading === 'number') h = e.webkitCompassHeading;
        else if (e.absolute && typeof e.alpha === 'number') h = 360 - e.alpha;
        if (h === null) return;
        const screen = window.screen?.orientation?.angle || 0;
        this.heading = (h + screen + 360) % 360;
    }

    renderDial(bearing) {
        const rot = this.heading === null ? 0 : -this.heading;
        const ticks = [];
        for (let a = 0; a < 360; a += 10) {
            const major = a % 90 === 0;
            ticks.push(svg`<line class="tick ${major ? 'major' : ''}" x1="180" y1=${major ? 26 : 30} x2="180" y2="40" transform="rotate(${a} 180 180)"></line>`);
        }
        const labels = [['N', 0], ['E', 90], ['S', 180], ['W', 270]].map(([l, a]) => {
            const r = (a * Math.PI) / 180;
            return svg`<text class="card-l ${l === 'N' ? 'n' : ''}" x=${180 + Math.sin(r) * 122} y=${180 - Math.cos(r) * 122}
                transform="rotate(${-rot} ${180 + Math.sin(r) * 122} ${180 - Math.cos(r) * 122})">${l}</text>`;
        });
        return html`
            <svg viewBox="0 0 360 360" role="img" aria-label=${this.t('bearing', { d: Math.round(bearing) })}>
                <polygon class="marker" points="180,2 172,16 188,16"></polygon>
                <g class="rose" style="transform: rotate(${rot}deg)">
                    <circle class="face" cx="180" cy="180" r="158"></circle>
                    ${ticks}
                    ${labels}
                    <g transform="rotate(${bearing} 180 180)">
                        <line class="needle" x1="180" y1="180" x2="180" y2="64"></line>
                        <g transform="translate(166 34)">
                            <rect class="kaaba" width="28" height="28" rx="3"></rect>
                            <rect class="kaaba-band" y="7" width="28" height="4"></rect>
                        </g>
                    </g>
                    <circle cx="180" cy="180" r="7" fill="var(--c)"></circle>
                </g>
            </svg>`;
    }

    render() {
        const bearing = this.loc ? qiblaBearing(this.loc.lat, this.loc.lng) : 0;
        const km = this.loc ? Math.round(distanceToKaaba(this.loc.lat, this.loc.lng)) : 0;
        const diff = this.heading === null ? null : ((bearing - this.heading + 540) % 360) - 180;
        const aligned = diff !== null && Math.abs(diff) <= ALIGN_TOLERANCE;
        if (aligned && !this._wasAligned) navigator.vibrate?.(40);
        this._wasAligned = aligned;

        return html`
            <bb-app-bar app="qibla">
                ${this.loc ? html`<button slot="actions" class="icon-btn" title=${this.t('share')} aria-label=${this.t('share')}
                    @click=${() => shareContent({ text: `Qibla: ${this.t('bearing', { d: Math.round(bearing) })}` })}>${icon('share')}</button>` : ''}
            </bb-app-bar>
            <main>
                ${!this.loc ? html`
                    <span class="icon" style="font-size:56px;color:var(--c)">explore</span>
                    <p class="muted">${this.t('intro')}</p>
                    <button class="btn" style="background:var(--c)" @click=${() => this.locate()} ?disabled=${this.busy}>${icon('my_location')}${this.t('locate')}</button>
                    ${this.busy ? html`<div class="spinner"></div>` : ''}
                    ${this.problem ? html`<p class="problem">${this.problem}</p>` : ''}
                ` : html`
                    <div class="dial ${aligned ? 'aligned' : ''}">${this.renderDial(bearing)}</div>
                    <div class="big">${this.num(Math.round(bearing))}°</div>
                    <p class="muted">${this.t('bearing', { d: this.num(Math.round(bearing)) })} · ${this.t('distance', { d: this.num(km) })}</p>
                    ${this.compass
                        ? this.heading === null
                            ? html`<p class="muted">${this.t('calibrate')}</p>`
                            : html`<p class="status ${aligned ? 'ok' : ''}">${icon(aligned ? 'check_circle' : 'screen_rotation')}${aligned ? this.t('aligned') : this.t('turn')}</p>`
                        : html`<p class="muted">${this.t('noCompass', { d: this.num(Math.round(bearing)) })}</p>`}
                    <div class="row">
                        ${this.compass ? '' : html`<button class="btn" style="background:var(--c)" @click=${() => this.startCompass()}>${icon('explore')}${this.t('startCompass')}</button>`}
                        <button class="btn ghost" @click=${() => this.locate()} ?disabled=${this.busy}>${icon('my_location')}${this.t('relocate')}</button>
                    </div>
                    ${this.problem ? html`<p class="problem">${this.problem}</p>` : ''}
                `}
                <a class="btn ghost times" href="/mawaqit-as-salat/">${icon('schedule')}${this.t('times')}</a>
            </main>
            <div class="info"><bb-guide .doc=${INFO} key="qibla.info"></bb-guide></div>
        `;
    }
}

customElements.get('qibla-app') || customElements.define('qibla-app', QiblaApp);
