import { html, css } from '../lib/lit.js';
import { I18nElement, pick } from '../lib/i18n.js';
import { base, icon } from '../lib/ui.js';
import { kit } from '../lib/kit.js';
import { store } from '../lib/store.js';
import { fetchJson } from '../lib/net.js';

// <recite-record>: record yourself reciting a verse, then listen to the reciter and to yourself one after the other,
// to check tajwid or a surah you memorised. The recording stays in the page's memory (never uploaded); it can be
// downloaded. The reciter's audio is from everyayah.com, as in the Quran reader. "bb.record.at" = { s, a, r }.
const KEY = 'record.at';
const RECITERS = [
    { id: 'Husary_Muallim_128kbps', name: { en: 'Al-Husary (teaching)', ar: 'الحصري (المعلم)', fr: 'Al-Husary (enseignement)' } },
    { id: 'Husary_128kbps', name: { en: 'Mahmoud Al-Husary', ar: 'محمود خليل الحصري', fr: 'Mahmoud Al-Husary' } },
    { id: 'Minshawy_Murattal_128kbps', name: { en: 'Al-Minshawi (Murattal)', ar: 'محمد صديق المنشاوي (مرتل)', fr: 'Al-Minshawi (Murattal)' } },
    { id: 'Alafasy_128kbps', name: { en: 'Mishary Alafasy', ar: 'مشاري العفاسي', fr: 'Mishary Alafasy' } },
    { id: 'Abdul_Basit_Murattal_192kbps', name: { en: 'Abdul Basit (Murattal)', ar: 'عبد الباسط عبد الصمد (مرتل)', fr: 'Abdul Basit (Murattal)' } }
];
const pad3 = n => String(n).padStart(3, '0');

export class ReciteRecord extends I18nElement {
    static properties = { meta: { state: true }, verses: { state: true }, sura: { state: true }, aya: { state: true }, reciter: { state: true },
        state: { state: true }, mine: { state: true }, secs: { state: true }, problem: { state: true } };

    static strings = {
        en: { surah: 'Surah', verse: 'Verse', reciter: 'Reciter', listen: 'Listen to the reciter', record: 'Record myself', stop: 'Stop', mineP: 'Play mine', both: 'Reciter, then me',
            again: 'Record again', save: 'Download my recording', prev: 'Previous verse', next: 'Next verse', recording: 'Recording… {s}', playing: 'Playing…',
            noMic: 'The microphone could not be opened. Allow it for this site in your browser, then try again.', noRec: 'This browser cannot record audio.',
            privacy: 'Your recording stays on this page: it is not sent anywhere, and it is gone when you leave unless you download it.', loading: 'Loading…' },
        ar: { surah: 'السورة', verse: 'الآية', reciter: 'القارئ', listen: 'استمع إلى القارئ', record: 'سجّل تلاوتي', stop: 'أوقف', mineP: 'استمع إلى تلاوتي', both: 'القارئ ثم أنا',
            again: 'سجّل من جديد', save: 'نزّل تسجيلي', prev: 'الآية السابقة', next: 'الآية التالية', recording: 'جارٍ التسجيل… {s}', playing: 'جارٍ التشغيل…',
            noMic: 'تعذّر فتح الميكروفون. اسمح به لهذا الموقع في متصفحك ثم أعد المحاولة.', noRec: 'هذا المتصفح لا يسجّل الصوت.',
            privacy: 'يبقى تسجيلك في هذه الصفحة: لا يُرسل إلى أي مكان، ويذهب حين تغادرها إلا إن نزّلته.', loading: 'جارٍ التحميل…' },
        fr: { surah: 'Sourate', verse: 'Verset', reciter: 'Récitateur', listen: 'Écouter le récitateur', record: 'M’enregistrer', stop: 'Arrêter', mineP: 'Écouter le mien', both: 'Le récitateur, puis moi',
            again: 'Réenregistrer', save: 'Télécharger mon enregistrement', prev: 'Verset précédent', next: 'Verset suivant', recording: 'Enregistrement… {s}', playing: 'Lecture…',
            noMic: 'Le micro n’a pas pu être ouvert. Autorise-le pour ce site dans ton navigateur, puis réessaie.', noRec: 'Ce navigateur ne peut pas enregistrer le son.',
            privacy: 'Ton enregistrement reste sur cette page : il n’est envoyé nulle part, et disparaît quand tu la quittes, sauf si tu le télécharges.', loading: 'Chargement…' }
    };

    static styles = [base, kit, css`
        :host { --c: var(--app-color, #8a4f2a); }
        .verse { font-family: var(--bb-font-quran, inherit); font-size: 1.6rem; line-height: 2.2; text-align: center; padding: 12px 4px; }
        .row { display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; }
        .big { min-height: 56px; padding: 0 22px; font-size: 1rem; }
        .rec { background: #c0392b !important; border-color: #c0392b !important; color: #fff !important; }
        .status { text-align: center; color: var(--ct); font-weight: 700; min-height: 1.6em; margin: 0; }
        .pick { display: grid; grid-template-columns: minmax(0, 2fr) minmax(0, 1fr); gap: 10px; }
        .dot { display: inline-block; width: 10px; height: 10px; border-radius: 50%; background: #fff; animation: blink 1s infinite; }
        @keyframes blink { 50% { opacity: .2; } }
        .nav { display: flex; justify-content: space-between; }
    `];

    constructor() {
        super();
        const at = store.get(KEY, {});
        this.sura = at.s || 1; this.aya = at.a || 1; this.reciter = RECITERS.some(x => x.id === at.r) ? at.r : RECITERS[0].id;
        this.meta = null; this.verses = null; this.state = 'idle'; this.mine = null; this.secs = 0; this.problem = '';
        this.player = new Audio();
        this.player.addEventListener('ended', () => this.onEnded());
    }

    connectedCallback() {
        super.connectedCallback();
        fetchJson('/api/quran/surahs.json').then(m => { this.meta = m; this.loadSurah(); }, () => {});
    }

    disconnectedCallback() { this.stopAll(); super.disconnectedCallback(); }

    async loadSurah() {
        this.verses = null;
        try { this.verses = (await fetchJson(`/api/quran/editions/ara-quranuthmanihaf/${this.sura}.json`)).chapter; } catch { this.verses = []; }
    }

    remember() { store.set(KEY, { s: this.sura, a: this.aya, r: this.reciter }); }

    go(s, a) {
        this.stopAll(); this.dropMine();
        const changed = s !== this.sura;
        this.sura = s; this.aya = a; this.remember();
        if (changed) this.loadSurah();
    }

    step(k) {
        const n = this.meta.surahs[this.sura - 1].verses;
        if (this.aya + k >= 1 && this.aya + k <= n) this.go(this.sura, this.aya + k);
        else if (k > 0 && this.sura < 114) this.go(this.sura + 1, 1);
        else if (k < 0 && this.sura > 1) this.go(this.sura - 1, this.meta.surahs[this.sura - 2].verses);
    }

    url() { return `https://everyayah.com/data/${this.reciter}/${pad3(this.sura)}${pad3(this.aya)}.mp3`; }

    play(src, then = null) {
        this.stopPlay();
        this.after = then;
        this.player.src = src;
        this.state = 'playing';
        this.player.play().catch(() => { this.state = 'idle'; });
    }

    onEnded() {
        const then = this.after; this.after = null;
        if (then) then(); else this.state = 'idle';
    }

    stopPlay() { this.player.pause(); this.after = null; if (this.state === 'playing') this.state = 'idle'; }

    async record() {
        this.stopPlay(); this.problem = '';
        if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') { this.problem = this.t('noRec'); return; }
        try { this.stream = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch { this.problem = this.t('noMic'); return; }
        this.dropMine();
        const chunks = [];
        this.rec = new MediaRecorder(this.stream);
        this.rec.ondataavailable = e => e.data.size && chunks.push(e.data);
        this.rec.onstop = () => {
            const blob = new Blob(chunks, { type: this.rec.mimeType || 'audio/webm' });
            this.mine = { url: URL.createObjectURL(blob), type: blob.type };
            this.stream.getTracks().forEach(t => t.stop());
            this.state = 'idle';
        };
        this.rec.start();
        this.state = 'recording'; this.secs = 0;
        this._timer = setInterval(() => { this.secs++; }, 1000);
    }

    stopRecord() { clearInterval(this._timer); if (this.rec?.state === 'recording') this.rec.stop(); }

    stopAll() { this.stopPlay(); this.stopRecord(); }

    dropMine() { if (this.mine) URL.revokeObjectURL(this.mine.url); this.mine = null; }

    render() {
        if (!this.meta) return html`<div class="card panel"><p class="note">${this.t('loading')}</p></div>`;
        const sur = this.meta.surahs[this.sura - 1], v = this.verses?.find(x => x.verse === this.aya);
        const rec = this.state === 'recording', rtl = document.documentElement.dir === 'rtl';
        const ext = this.mine?.type.includes('mp4') ? 'm4a' : this.mine?.type.includes('ogg') ? 'ogg' : 'webm';
        return html`<div class="card panel">
            <div class="pick">
                <label class="field"><span>${this.t('surah')}</span>
                    <select ?disabled=${rec} @change=${e => this.go(Number(e.target.value), 1)}>${this.meta.surahs.map(x => html`<option value=${x.n} ?selected=${x.n === this.sura}>${this.num(x.n)}. ${this.lang === 'ar' ? x.ar : x.name}</option>`)}</select></label>
                <label class="field"><span>${this.t('verse')}</span>
                    <select ?disabled=${rec} @change=${e => this.go(this.sura, Number(e.target.value))}>${Array.from({ length: sur.verses }, (_, i) => html`<option value=${i + 1} ?selected=${i + 1 === this.aya}>${this.num(i + 1)}</option>`)}</select></label>
            </div>
            <label class="field"><span>${this.t('reciter')}</span>
                <select ?disabled=${rec} @change=${e => { this.reciter = e.target.value; this.remember(); }}>${RECITERS.map(x => html`<option value=${x.id} ?selected=${x.id === this.reciter}>${pick(x.name, this.lang)}</option>`)}</select></label>
            <p class="verse" lang="ar" dir="rtl">${v ? v.text : '…'}</p>
            <p class="status" role="status">${rec ? this.t('recording', { s: this.num(this.secs) }) : this.state === 'playing' ? this.t('playing') : ''}</p>
            <div class="row">
                ${rec ? html`<button class="btn big rec" @click=${() => this.stopRecord()}><span class="dot"></span>${this.t('stop')}</button>`
                    : html`<button class="btn ghost big" @click=${() => (this.state === 'playing' ? this.stopPlay() : this.play(this.url()))}>${icon(this.state === 'playing' ? 'stop' : 'headphones')}${this.t(this.state === 'playing' ? 'stop' : 'listen')}</button>
                        <button class="btn big" @click=${() => this.record()}>${icon('mic')}${this.t(this.mine ? 'again' : 'record')}</button>`}
            </div>
            ${this.mine && !rec ? html`<div class="row">
                <button class="btn ghost" @click=${() => this.play(this.mine.url)}>${icon('play_arrow')}${this.t('mineP')}</button>
                <button class="btn ghost" @click=${() => this.play(this.url(), () => this.play(this.mine.url))}>${icon('compare_arrows')}${this.t('both')}</button>
                <a class="btn ghost" href=${this.mine.url} download=${`${this.sura}-${this.aya}.${ext}`}>${icon('download')}${this.t('save')}</a>
            </div>` : ''}
            ${this.problem ? html`<p class="note" style="color:#c0392b">${this.problem}</p>` : ''}
            <div class="nav">
                <button class="btn ghost" ?disabled=${rec} @click=${() => this.step(-1)}>${icon(rtl ? 'chevron_right' : 'chevron_left')}${this.t('prev')}</button>
                <button class="btn ghost" ?disabled=${rec} @click=${() => this.step(1)}>${this.t('next')}${icon(rtl ? 'chevron_left' : 'chevron_right')}</button>
            </div>
            <p class="note">${icon('lock')} ${this.t('privacy')}</p>
        </div>`;
    }
}

customElements.get('recite-record') || customElements.define('recite-record', ReciteRecord);
