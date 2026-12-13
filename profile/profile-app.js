import { html, css } from '../lib/lit.js';
import { I18nElement, pick, viewPref } from '../lib/i18n.js';
import { base, icon, toast } from '../lib/ui.js';
import { store, getProgress, getAllActivity, getActivityLog, getActivity, clearActivity, dayKey, markBackup, backupInfo } from '../lib/store.js';
import { appById, freshUrl, unlockedApps, unlockedUntil, unlockWith, lockApp, isRemembered, UNLOCK_MINUTES } from '../lib/apps.js';
import { savedItems, removeSaved } from '../lib/saved.js';
import { BRAND } from '../lib/brand.js';
import '../lib/offline-card.js';

// Local profile: everything done in the apps, read from the activity history kept on this
// device (see logActivity in lib/store.js). Nothing is sent anywhere; the whole profile can be
// saved to a file and restored on another device.
const WEEKS = 12;
const PAGE = 40;
const plural = (one, two, few, many) => ({ one, two, few, many });

const daysAgo = n => {
    const d = new Date();
    d.setHours(12, 0, 0, 0);
    d.setDate(d.getDate() - n);
    return d;
};

/** Current and best run of days with some activity. */
function streaks(days) {
    let current = 0;
    let i = days[dayKey()] > 0 ? 0 : 1;
    while (days[dayKey(daysAgo(i))] > 0) {
        current++;
        i++;
    }
    let best = 0, run = 0, prev = null;
    for (const key of Object.keys(days).filter(k => days[k] > 0).sort()) {
        const d = new Date(`${key}T12:00:00`);
        run = prev && Math.round((d - prev) / 86400000) === 1 ? run + 1 : 1;
        best = Math.max(best, run);
        prev = d;
    }
    return { current, best: Math.max(best, current) };
}

const sum = (days, from = '') => Object.entries(days).reduce((s, [d, n]) => (d >= from ? s + n : s), 0);

// Suggested names: a Companion of the Prophet ﷺ with a virtue, e.g. «خالد الشجاع», «نسيبة المقدامة».
// [ar, en, fr] for each name; the virtues have a masculine and a feminine form.
const COMPANIONS = {
    m: [
        ['خالد', 'Khalid', 'Khalid'], ['حمزة', 'Hamza', 'Hamza'], ['عمر', 'Umar', 'Omar'], ['علي', 'Ali', 'Ali'],
        ['عثمان', 'Uthman', 'Othmane'], ['سعد', 'Saad', 'Saad'], ['الزبير', 'Zubayr', 'Zoubeyr'], ['طلحة', 'Talha', 'Talha'],
        ['بلال', 'Bilal', 'Bilal'], ['مصعب', 'Musab', 'Mossab'], ['عمّار', 'Ammar', 'Ammar'], ['معاذ', 'Muadh', 'Mouadh'],
        ['جعفر', 'Jafar', 'Jaafar'], ['سلمان', 'Salman', 'Salman'], ['أنس', 'Anas', 'Anas'], ['أسامة', 'Usama', 'Oussama'],
        ['البراء', 'Bara', 'Baraa'], ['جابر', 'Jabir', 'Jaber'], ['صهيب', 'Suhayb', 'Souhayb'], ['خُبيب', 'Khubayb', 'Khoubayb'],
        ['عكرمة', 'Ikrima', 'Ikrima'], ['القعقاع', 'Qaqa', 'Qaqaa'], ['عبادة', 'Ubada', 'Oubada'], ['حذيفة', 'Hudhayfa', 'Houdhayfa'],
        ['المقداد', 'Miqdad', 'Miqdad'], ['زيد', 'Zayd', 'Zayd'], ['سعيد', 'Said', 'Saïd']
    ],
    f: [
        ['خديجة', 'Khadija', 'Khadija'], ['عائشة', 'Aisha', 'Aïcha'], ['فاطمة', 'Fatima', 'Fatima'], ['أسماء', 'Asma', 'Asma'],
        ['سمية', 'Sumayya', 'Soumaya'], ['نسيبة', 'Nusayba', 'Noussayba'], ['خولة', 'Khawla', 'Khawla'], ['صفية', 'Safiyya', 'Safia'],
        ['رقية', 'Ruqayya', 'Rokaya'], ['زينب', 'Zaynab', 'Zineb'], ['حفصة', 'Hafsa', 'Hafsa'], ['سودة', 'Sawda', 'Sawda'],
        ['ميمونة', 'Maymuna', 'Maymouna'], ['جويرية', 'Juwayriya', 'Jouwayriya'], ['رملة', 'Ramla', 'Ramla'], ['الخنساء', 'Khansa', 'Khansa'],
        ['رُفيدة', 'Rufayda', 'Roufayda'], ['الشفاء', 'Shifa', 'Chifa'], ['أروى', 'Arwa', 'Arwa'], ['سلمى', 'Salma', 'Salma'], ['لبابة', 'Lubaba', 'Loubaba']
    ]
};
// [ar masculine, ar feminine, en, fr masculine, fr feminine]
const VIRTUES = [
    ['الشجاع', 'الشجاعة', 'the Brave', 'le Brave', 'la Brave'],
    ['المقدام', 'المقدامة', 'the Bold', 'l’Audacieux', 'l’Audacieuse'],
    ['الفارس', 'الفارسة', 'the Knight', 'le Cavalier', 'la Cavalière'],
    ['الباسل', 'الباسلة', 'the Valiant', 'le Vaillant', 'la Vaillante'],
    ['الجسور', 'الجسورة', 'the Daring', 'l’Intrépide', 'l’Intrépide'],
    ['الصابر', 'الصابرة', 'the Patient', 'le Patient', 'la Patiente'],
    ['الصادق', 'الصادقة', 'the Truthful', 'le Véridique', 'la Véridique'],
    ['الأمين', 'الأمينة', 'the Trustworthy', 'le Loyal', 'la Loyale'],
    ['الثابت', 'الثابتة', 'the Steadfast', 'l’Inébranlable', 'l’Inébranlable'],
    ['الكريم', 'الكريمة', 'the Generous', 'le Généreux', 'la Généreuse'],
    ['الوفيّ', 'الوفيّة', 'the Faithful', 'le Fidèle', 'la Fidèle'],
    ['الحليم', 'الحليمة', 'the Forbearing', 'le Clément', 'la Clémente'],
    ['العادل', 'العادلة', 'the Just', 'le Juste', 'la Juste'],
    ['النبيل', 'النبيلة', 'the Noble', 'le Noble', 'la Noble'],
    ['الحازم', 'الحازمة', 'the Resolute', 'le Résolu', 'la Résolue']
];

/** A name such as «خالد الشجاع» / "Khalid the Brave" / « Khalid le Brave », in the reader's language. */
function suggestName(gender, lang, seed) {
    const names = COMPANIONS[gender];
    const name = names[seed % names.length];
    const v = VIRTUES[Math.floor(seed / names.length) % VIRTUES.length];
    if (lang === 'ar') return `${name[0]} ${gender === 'f' ? v[1] : v[0]}`;
    if (lang === 'fr') return `${name[2]} ${gender === 'f' ? v[4] : v[3]}`;
    return `${name[1]} ${v[2]}`;
}

export class ProfileApp extends I18nElement {
    static properties = {
        all: { state: true }, log: { state: true }, name: { state: true }, shownLog: { state: true }, confirming: { state: true },
        gender: { state: true }, seed: { state: true }, viewMode: { state: true }
    };

    static strings = {
        en: {
            suggest: 'A name from the Companions', brother: 'Brother', sister: 'Sister', another: 'Another', use: 'Use it',
            title: 'My profile', namePlaceholder: 'Your name (optional)', since: 'Active since {d}', fresh: 'Your activity in the apps will appear here.',
            privacy: 'Your profile is kept only on this device. Nobody else sees it.',
            streak: 'Current streak', best: 'Best streak', activeDays: 'Active days', total: 'Actions', apps: 'Apps used',
            days: { one: '1 day', other: '{n} days' },
            calendar: 'The last 12 weeks', less: 'Less', more: 'More',
            yourApps: 'Progress by app', todayN: 'Today {n}', weekN: '7 days {n}', totalN: 'Total {n}', continue: 'Continue', open: 'Open',
            khatma: '{p}% of the khatma', lastAt: 'Last: {x}',
            recent: 'Recent activity', today: 'Today', yesterday: 'Yesterday', showMore: 'Show more', times: '×{n}',
            empty: 'Nothing yet. Open an app: what you read, recite and practise is counted here.',
            viewTitle: 'Default view', viewAuto: 'Automatic', viewRead: 'Reading', viewReel: 'Sequential', viewHint: 'How the adhkar, Hisn al-Muslim, the Quran and the other reels open. Automatic: sequential on a phone, reading on a larger screen. The switch in each app still changes it on the page.',
            data: 'Your data', export: 'Save my profile to a file', import: 'Restore from a file', clear: 'Clear the activity history',
            clearConfirm: 'Clear the whole activity history? Your apps keep their own progress.', cancel: 'Cancel',
            exported: 'Profile saved', imported: 'Profile restored', badFile: `This file is not a profile from ${BRAND.en}.`,
            exportHint: 'The file holds everything the apps keep on this device: activity, bookmarks, plans and settings.',
            backupAt: 'Last saved to a file: {x}.', backupNever: 'Never saved to a file yet. Everything here lives only in this browser: a lost phone or cleared browsing data takes it all.', backupOld: 'It has been a while: save a new copy, and keep it somewhere safe (your email, your cloud drive).',
            savedTitle: 'Saved', savedHint: 'Verses, hadiths and adhkar you saved with the bookmark button. Tap one to open it where it is.', remove: 'Remove',
            unlock: 'App code', unlockHint: 'Some guides, for married adults, stay hidden until you enter their code here. They open for {n} minutes, are never kept in your history, then ask for the code again.', until: 'until {t}', codePlaceholder: 'Code', open2: 'Show', badCode: 'This code opens nothing.', unlocked: 'Now shown: {x}', hide: 'Hide again'
        },
        ar: {
            suggest: 'اسم من أسماء الصحابة', brother: 'أخ', sister: 'أخت', another: 'غيره', use: 'استخدمه',
            title: 'ملفّي', namePlaceholder: 'اسمك (اختياري)', since: 'نشِط منذ {d}', fresh: 'سيظهر هنا نشاطك في التطبيقات.',
            privacy: 'يُحفظ ملفّك على هذا الجهاز فقط، ولا يراه أحد غيرك.',
            streak: 'المواظبة الحالية', best: 'أطول مواظبة', activeDays: 'أيام النشاط', total: 'الأعمال', apps: 'التطبيقات',
            days: plural('يوم واحد', 'يومان', '{n} أيام', '{n} يومًا'),
            calendar: 'آخر ١٢ أسبوعًا', less: 'أقل', more: 'أكثر',
            yourApps: 'التقدّم في كل تطبيق', todayN: 'اليوم {n}', weekN: '٧ أيام {n}', totalN: 'المجموع {n}', continue: 'تابع', open: 'افتح',
            khatma: '{p}٪ من الختمة', lastAt: 'آخرها: {x}',
            recent: 'آخر النشاط', today: 'اليوم', yesterday: 'أمس', showMore: 'عرض المزيد', times: '×{n}',
            empty: 'لا شيء بعد. افتح تطبيقًا: ما تقرؤه وتذكره وتعمله يُحسب هنا.',
            viewTitle: 'طريقة العرض', viewAuto: 'تلقائي', viewRead: 'قراءة', viewReel: 'متتابع', viewHint: 'كيف تُفتح الأذكار وحصن المسلم والقرآن وسائر صفحات التتابع. تلقائي: متتابع على الهاتف، وقراءة على الشاشة الكبيرة. ويبقى الزر في كل تطبيق يغيّرها في الصفحة.',
            data: 'بياناتك', export: 'احفظ ملفّي في ملف', import: 'استرجع من ملف', clear: 'امسح سجل النشاط',
            clearConfirm: 'هل تمسح سجل النشاط كله؟ تحتفظ التطبيقات بتقدّمها.', cancel: 'إلغاء',
            exported: 'حُفظ الملف', imported: 'استُرجع الملف', badFile: `هذا الملف ليس ملفًا من ${BRAND.ar}.`,
            exportHint: 'يحوي الملف كل ما تحفظه التطبيقات على هذا الجهاز: النشاط والعلامات والخطط والإعدادات.',
            backupAt: 'آخر حفظ في ملف: {x}.', backupNever: 'لم تحفظ نسخة في ملف بعد. كل ما هنا محفوظ في هذا المتصفح وحده: إن ضاع الهاتف أو مُسحت بيانات التصفح ذهب كله.', backupOld: 'مضت مدة: احفظ نسخة جديدة، واجعلها في مكان آمن (بريدك أو تخزينك السحابي).',
            savedTitle: 'المحفوظات', savedHint: 'الآيات والأحاديث والأذكار التي حفظتها بزر الحفظ. اضغط على أحدها لتفتحه في موضعه.', remove: 'إزالة',
            unlock: 'رمز التطبيقات', unlockHint: 'بعض الأدلة الخاصة بالمتزوجين تبقى مخفية حتى تُدخل رمزها هنا. تُفتح {n} دقيقة، ولا تُحفظ في سجلك، ثم يُطلب الرمز من جديد.', until: 'حتى {t}', codePlaceholder: 'الرمز', open2: 'أظهر', badCode: 'هذا الرمز لا يفتح شيئًا.', unlocked: 'ظهر الآن: {x}', hide: 'أخفِه'
        },
        fr: {
            suggest: 'Un nom de Compagnon', brother: 'Frère', sister: 'Sœur', another: 'Un autre', use: 'Le prendre',
            title: 'Mon profil', namePlaceholder: 'Votre nom (facultatif)', since: 'Actif depuis le {d}', fresh: 'Votre activité dans les applications apparaîtra ici.',
            privacy: 'Votre profil est gardé seulement sur cet appareil. Personne d’autre ne le voit.',
            streak: 'Série en cours', best: 'Meilleure série', activeDays: 'Jours actifs', total: 'Actions', apps: 'Applications',
            days: { one: '{n} jour', other: '{n} jours' },
            calendar: 'Les 12 dernières semaines', less: 'Moins', more: 'Plus',
            yourApps: 'Progression par application', todayN: 'Aujourd’hui {n}', weekN: '7 jours {n}', totalN: 'Total {n}', continue: 'Reprendre', open: 'Ouvrir',
            khatma: '{p} % de la khatma', lastAt: 'Dernier : {x}',
            recent: 'Activité récente', today: 'Aujourd’hui', yesterday: 'Hier', showMore: 'Voir plus', times: '×{n}',
            empty: 'Rien pour l’instant. Ouvrez une application : ce que vous lisez, récitez et pratiquez est compté ici.',
            viewTitle: 'Affichage par défaut', viewAuto: 'Automatique', viewRead: 'Lecture', viewReel: 'À la suite', viewHint: 'Comment s’ouvrent les adhkar, la Citadelle du musulman, le Coran et les autres pages à la suite. Automatique : à la suite sur téléphone, lecture sur grand écran. Le bouton de chaque application le change toujours sur la page.',
            data: 'Vos données', export: 'Enregistrer mon profil dans un fichier', import: 'Restaurer depuis un fichier', clear: 'Effacer l’historique d’activité',
            clearConfirm: 'Effacer tout l’historique d’activité ? Les applications gardent leur progression.', cancel: 'Annuler',
            exported: 'Profil enregistré', imported: 'Profil restauré', badFile: `Ce fichier n’est pas un profil ${BRAND.en}.`,
            exportHint: 'Le fichier contient tout ce que les applications gardent sur cet appareil : activité, signets, plans et réglages.',
            backupAt: 'Dernière copie dans un fichier : {x}.', backupNever: 'Jamais copié dans un fichier. Tout ce qui est ici vit seulement dans ce navigateur : un téléphone perdu ou des données de navigation effacées, et tout disparaît.', backupOld: 'Cela fait un moment : enregistre une nouvelle copie, et garde-la en lieu sûr (ton e-mail, ton cloud).',
            savedTitle: 'Enregistrés', savedHint: 'Les versets, hadiths et adhkar enregistrés avec le bouton signet. Touchez-en un pour l’ouvrir à sa place.', remove: 'Retirer',
            unlock: 'Code des applications', unlockHint: 'Certains guides, pour les adultes mariés, restent cachés tant que leur code n’est pas saisi ici. Ils s’ouvrent {n} minutes, ne sont jamais gardés dans votre historique, puis redemandent le code.', until: 'jusqu’à {t}', codePlaceholder: 'Code', open2: 'Afficher', badCode: 'Ce code n’ouvre rien.', unlocked: 'Affiché désormais : {x}', hide: 'Cacher à nouveau'
        }
    };

    static styles = [base, css`
        :host { display: block; min-height: 100vh; }
        main { max-width: var(--bb-page, 760px); margin: 0 auto; padding: 18px var(--bb-gutter) 24px; display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; }
        h2 { font-size: var(--bb-h2, 1.05rem); }
        .muted { color: var(--bb-muted); }
        .who { padding: 18px; display: flex; align-items: center; gap: 14px; }
        .avatar { width: 56px; height: 56px; flex: none; border-radius: 50%; display: grid; place-items: center; font-size: 1.5rem; font-weight: 700;
            background: var(--bb-primary); color: var(--bb-on-primary); }
        .avatar .icon { font-size: 32px; }
        .who > div { flex: 1; min-width: 0; display: grid; gap: 2px; }
        .who input { width: 100%; border: 0; border-bottom: 1px dashed var(--bb-border); background: none; font-size: 1.2rem; font-weight: 700; padding: 2px 0; }
        .who input:focus { outline: 0; border-bottom-color: var(--bb-primary); }
        .who small { color: var(--bb-muted); }
        .suggest { padding: 12px 16px; display: grid; gap: 10px; margin-top: -6px; }
        .suggest header { display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; }
        .suggest header > span { font-size: .85rem; font-weight: 600; color: var(--bb-muted); display: inline-flex; align-items: center; gap: 6px; }
        .suggest .seg { width: auto; }
        .suggest .seg button { padding-inline: 14px; }
        .suggest .pick { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
        .suggest .pick strong { flex: 1; min-width: 0; font-size: 1.15rem; color: var(--bb-primary); }
        .suggest .pick .btn { min-height: var(--bb-btn-sm, 38px); padding: 4px 14px; font-weight: 500; }
        .tiles { display: grid; grid-template-columns: repeat(auto-fit, minmax(118px, 1fr)); gap: 10px; }
        .tile { padding: 12px 14px; display: grid; gap: 2px; }
        .tile b { font-size: 1.4rem; font-variant-numeric: tabular-nums; }
        .tile small { color: var(--bb-muted); font-size: .8rem; }
        .tile .icon { font-size: 20px; color: var(--bb-primary); }
        bb-activity { --bb-activity-margin: 0; --bb-activity-padding: 0; }

        .cal { padding: 16px; display: grid; gap: 10px; }
        .grid { display: grid; justify-content: center; grid-template-columns: repeat(${WEEKS}, minmax(0, 20px)); grid-template-rows: repeat(7, auto); grid-auto-flow: column; gap: 4px; }
        .cell { aspect-ratio: 1; border-radius: 4px; background: var(--bb-surface-2); }
        .cell[data-l="1"] { background: color-mix(in srgb, var(--bb-primary) 30%, var(--bb-surface-2)); }
        .cell[data-l="2"] { background: color-mix(in srgb, var(--bb-primary) 55%, var(--bb-surface-2)); }
        .cell[data-l="3"] { background: color-mix(in srgb, var(--bb-primary) 80%, var(--bb-surface-2)); }
        .cell[data-l="4"] { background: var(--bb-primary); }
        .cell.future { visibility: hidden; }
        .cell.now { outline: 2px solid var(--bb-text); outline-offset: 1px; }
        .legend { display: flex; align-items: center; justify-content: flex-end; gap: 4px; font-size: .75rem; color: var(--bb-muted); }
        .legend .cell { width: 12px; height: 12px; }

        .apps { display: grid; gap: 8px; }
        .app { padding: 12px 14px; display: grid; grid-template-columns: auto minmax(0, 1fr) auto; align-items: center; gap: 12px; color: inherit; transition: border-color .2s; }
        .app:hover { border-color: var(--c); }
        .logo { width: 40px; height: 40px; border-radius: var(--bb-radius); display: grid; place-items: center; color: #fff; background: var(--c); }
        .app strong { display: block; }
        .app small { color: var(--bb-muted); font-size: .8rem; display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .counts { display: flex; flex-wrap: wrap; gap: 4px 10px; font-size: .8rem; color: var(--bb-muted); font-variant-numeric: tabular-nums; }
        
        .spark { display: flex; align-items: flex-end; gap: 2px; height: 28px; width: 56px; }
        .spark span { flex: 1; border-radius: 2px; background: var(--c); opacity: .85; min-height: 2px; }
        .spark span.zero { background: var(--bb-surface-2); opacity: 1; }

        .day { font-size: .85rem; color: var(--bb-muted); font-weight: 600; margin-top: 4px; }
        .log { display: grid; gap: 6px; }
        .saved { padding: 10px 6px 10px 12px; display: flex; align-items: center; gap: 6px; }
        .saved a { flex: 1; min-width: 0; display: flex; align-items: flex-start; gap: 10px; color: inherit; text-decoration: none; }
        .saved .logo { width: 32px; height: 32px; border-radius: var(--bb-radius-sm); flex: none; }
        .saved .logo .icon { font-size: 18px; }
        .saved .txt { min-width: 0; display: grid; gap: 2px; }
        .saved strong { font-size: .92rem; }
        .saved .excerpt { font-size: .9rem; line-height: 1.7; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
        .saved small { color: var(--bb-muted); font-size: .78rem; }
        .hint { color: var(--bb-muted); font-size: .85rem; line-height: 1.6; margin-top: -6px; }
        .entry { padding: 10px 12px; display: grid; grid-template-columns: auto minmax(0, 1fr) auto; gap: 10px; align-items: center; color: inherit; }
        .entry .logo { width: 32px; height: 32px; border-radius: var(--bb-radius-sm); }
        .entry .logo .icon { font-size: 18px; }
        .entry span { min-width: 0; }
        .entry strong { font-size: .9rem; }
        .entry small { display: block; color: var(--bb-muted); font-size: .8rem; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .entry .when { text-align: end; font-size: .78rem; color: var(--bb-muted); font-variant-numeric: tabular-nums; white-space: nowrap; }
        .entry .when b { display: block; color: var(--ct); font-size: .85rem; }

        .data { padding: 16px; display: grid; gap: 10px; }
        .view { padding: 16px; display: grid; gap: 10px; }
        .view small { color: var(--bb-muted); line-height: 1.6; }
        .data .row { display: flex; flex-wrap: wrap; gap: 8px; }
        .backup { margin: 0; display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 8px; align-items: start; line-height: 1.7; font-size: .9rem; color: var(--bb-muted); }
        .backup .icon { color: var(--bb-primary); font-size: 22px; }
        .backup.due { color: var(--bb-text); padding: 10px 12px; border-radius: 12px; background: color-mix(in srgb, #c08a2a 14%, transparent); }
        .backup.due .icon { color: #a8701a; }
        .data .btn { flex: 1 1 160px; min-width: 0; }
        .data small { color: var(--bb-muted); font-size: .8rem; line-height: 1.6; }
        .danger { color: var(--bb-danger); }
        .empty, .note { color: var(--bb-muted); text-align: center; line-height: 1.7; font-size: .9rem; }
        .empty { padding: 20px; }
        input[type="file"] { display: none; }
        .unlock { padding: 14px 16px; display: grid; grid-template-columns: minmax(0, 1fr); gap: 10px; scroll-margin-top: calc(var(--bb-bar-h) + 10px); }
        .unlock form { display: flex; gap: 8px; }
        .unlock input { flex: 1; width: 0; min-width: 0; min-height: 44px; padding: 0 12px; border-radius: var(--bb-radius-sm); border: 1px solid var(--bb-border); background: var(--bb-surface); color: var(--bb-text); font-size: 1rem; }
        .unlock small { color: var(--bb-muted); font-size: .8rem; line-height: 1.6; }
        .unlock .open { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; }
    `];

    constructor() {
        super();
        const profile = store.get('profile', {});
        this.name = profile.name || '';
        this.gender = profile.gender === 'f' ? 'f' : 'm';
        this.seed = Math.floor(Math.random() * 10000);
        this.shownLog = PAGE;
        this.confirming = false;
        this.refresh();
        this._refresh = () => this.refresh();
    }

    connectedCallback() {
        super.connectedCallback();
        window.addEventListener('bb-activity', this._refresh);
        window.addEventListener('storage', this._refresh);
        window.addEventListener('bb-saved', this._refresh);
    }

    disconnectedCallback() {
        window.removeEventListener('bb-activity', this._refresh);
        window.removeEventListener('storage', this._refresh);
        window.removeEventListener('bb-saved', this._refresh);
        super.disconnectedCallback();
    }

    refresh() {
        this.all = getAllActivity();
        this.log = getActivityLog();
        this.saved = savedItems();
        this.requestUpdate();
    }

    setViewMode(v) {
        this.viewMode = v;
        if (v === 'auto') store.remove('viewMode'); else store.set('viewMode', v);
    }

    setName(name) {
        this.name = name;
        store.set('profile', { ...store.get('profile', {}), name: name.trim() });
    }

    setGender(gender) {
        this.gender = gender;
        store.set('profile', { ...store.get('profile', {}), gender });
    }

    /** Next suggestion: the next name and the next virtue. */
    another() {
        this.seed += 1 + COMPANIONS[this.gender].length;
    }

    renderSuggest() {
        const name = suggestName(this.gender, this.lang, this.seed);
        return html`
            <section class="suggest card">
                <header>
                    <span>${icon('auto_awesome')}${this.t('suggest')}</span>
                    <div class="seg" role="group" aria-label=${this.t('suggest')}>
                        <button aria-pressed=${this.gender === 'm'} @click=${() => this.setGender('m')}>${this.t('brother')}</button>
                        <button aria-pressed=${this.gender === 'f'} @click=${() => this.setGender('f')}>${this.t('sister')}</button>
                    </div>
                </header>
                <div class="pick">
                    <strong aria-live="polite">${name}</strong>
                    <button class="btn ghost" @click=${() => this.another()}>${icon('shuffle')}${this.t('another')}</button>
                    <button class="btn" @click=${() => this.setName(name)}>${icon('check')}${this.t('use')}</button>
                </div>
            </section>`;
    }

    label(l) {
        return l == null ? '' : pick(l, this.lang);
    }

    fmt(d, opts) {
        return new Intl.DateTimeFormat(this.locale('gregory'), opts).format(d);
    }

    ago(t) {
        const s = (t - Date.now()) / 1000;
        const rtf = new Intl.RelativeTimeFormat(this.locale(), { numeric: 'auto' });
        for (const [unit, size] of [['day', 86400], ['hour', 3600], ['minute', 60]]) {
            if (Math.abs(s) >= size) return rtf.format(Math.round(s / size), unit);
        }
        return rtf.format(0, 'minute');
    }

    /* ── data ─────────────────────────────────────────── */

    exportProfile() {
        const data = {};
        for (let i = 0; i < localStorage.length; i++) {
            const k = localStorage.key(i);
            if (k.startsWith('bb.')) data[k] = localStorage.getItem(k);
        }
        const blob = new Blob([JSON.stringify({ albayan: 1, at: new Date().toISOString(), data }, null, 1)], { type: 'application/json' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `${BRAND.id}-profile-${dayKey()}.json`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 1000);
        markBackup();
        this.requestUpdate();
        toast(this.t('exported'), 'download');
    }

    renderBackup() {
        const b = backupInfo();
        return html`<p class="backup ${b.due ? 'due' : ''}">${icon(b.due ? 'warning' : 'cloud_done')}<span>
            ${b.at ? this.t('backupAt', { x: this.ago(b.at) }) : this.t('backupNever')}${b.due && b.at ? ` ${this.t('backupOld')}` : ''}</span></p>`;
    }

    async importProfile(e) {
        const file = e.target.files?.[0];
        e.target.value = '';
        if (!file) return;
        try {
            const json = JSON.parse(await file.text());
            if (json?.albayan !== 1 || typeof json.data !== 'object') throw new Error('not a profile');
            for (const [k, v] of Object.entries(json.data)) if (k.startsWith('bb.') && typeof v === 'string') localStorage.setItem(k, v);
            toast(this.t('imported'), 'upload');
            setTimeout(() => location.reload(), 600);
        } catch {
            toast(this.t('badFile'), 'error');
        }
    }

    unlock(e) {
        e.preventDefault();
        const input = e.target.querySelector('input');
        const apps = unlockWith(input.value);
        if (!apps.length) return toast(this.t('badCode'), 'lock');
        input.value = '';
        toast(this.t('unlocked', { x: apps.map(a => pick(a.name, this.lang)).join('، ') }), 'lock_open');
        this.requestUpdate();
    }

    renderUnlock() {
        return html`
            <section class="unlock card" id="unlock">
                <h2>${icon('lock')} ${this.t('unlock')}</h2>
                <small>${this.t('unlockHint', { n: this.num(UNLOCK_MINUTES) })}</small>
                <form @submit=${e => this.unlock(e)}>
                    <input autocomplete="off" autocapitalize="off" spellcheck="false" placeholder=${this.t('codePlaceholder')} aria-label=${this.t('unlock')} />
                    <button class="btn">${icon('lock_open')}${this.t('open2')}</button>
                </form>
                ${unlockedApps().map(appById).filter(Boolean).map(a => html`
                    <div class="open"><a href=${a.path}>${icon(a.icon)} ${pick(a.name, this.lang)}</a>
                        <small>${this.t('until', { t: new Intl.DateTimeFormat(this.locale('gregory'), { hour: 'numeric', minute: '2-digit' }).format(unlockedUntil(a.id)) })}</small>
                        <button class="chip" @click=${() => { lockApp(a.id); this.requestUpdate(); }}>${icon('visibility_off')}${this.t('hide')}</button></div>`)}
            </section>`;
    }

    // /profile/#unlock (from a locked app) opens at the code, /profile/#data (the backup reminder) at the data. The cards above it draw late and push it down,
    // so it is kept in place until the page has been still for half a second (3 s at most), unless the reader moves.
    firstUpdated() {
        const id = location.hash.slice(1);
        if (!['unlock', 'data', 'offline'].includes(id)) return;
        const events = ['wheel', 'touchstart', 'keydown'];
        let stop = false, still = 0, last = '';
        const cancel = () => (stop = true);
        events.forEach(ev => addEventListener(ev, cancel, { passive: true }));
        const until = Date.now() + 3000;
        // A timer, not requestAnimationFrame, which waits while the tab is in the background.
        const step = () => {
            const el = this.renderRoot.getElementById(id);
            if (!stop && el) {
                el.scrollIntoView({ block: 'start', behavior: 'instant' });
                const now = `${Math.round(el.getBoundingClientRect().top + scrollY)}|${document.documentElement.scrollHeight}`;
                still = now === last ? still + 1 : 0;
                last = now;
            }
            if (!stop && still < 10 && Date.now() < until) return setTimeout(step, 50);
            events.forEach(ev => removeEventListener(ev, cancel));
            if (!stop) el?.querySelector('input')?.focus({ preventScroll: true });
        };
        setTimeout(step, 50);
    }

    /* ── render ───────────────────────────────────────── */

    renderCalendar(days) {
        // Columns are weeks (oldest first), rows the days of the week; the last column ends today.
        const today = new Date();
        today.setHours(12, 0, 0, 0);
        const end = new Date(today);
        end.setDate(end.getDate() + (6 - ((today.getDay() + 6) % 7))); // to the end of this week (Sunday)
        const total = WEEKS * 7;
        const values = Object.values(days).filter(n => n > 0).sort((a, b) => a - b);
        const q = p => values[Math.floor((values.length - 1) * p)] || 1;
        const steps = [q(.25), q(.5), q(.75)];
        const level = n => (!n ? 0 : n <= steps[0] ? 1 : n <= steps[1] ? 2 : n <= steps[2] ? 3 : 4);
        return html`
            <section class="cal card">
                <h2>${this.t('calendar')}</h2>
                <div class="grid" dir="ltr">
                    ${Array.from({ length: total }, (_, i) => {
                        const d = new Date(end);
                        d.setDate(end.getDate() - (total - 1 - i));
                        const key = dayKey(d);
                        const n = days[key] || 0;
                        return html`<span class="cell ${d > today ? 'future' : ''} ${key === dayKey() ? 'now' : ''}" data-l=${level(n)}
                            title="${this.fmt(d, { weekday: 'short', day: 'numeric', month: 'short' })} · ${this.num(n)}"></span>`;
                    })}
                </div>
                <div class="legend">${this.t('less')}${[0, 1, 2, 3, 4].map(l => html`<span class="cell" data-l=${l}></span>`)}${this.t('more')}</div>
            </section>
        `;
    }

    renderApps() {
        const progress = Object.fromEntries(getProgress().map(p => [p.app, p]));
        const week = dayKey(daysAgo(6));
        const rows = Object.entries(this.all)
            .map(([id, days]) => ({ id, app: appById(id), days, total: sum(days) }))
            .filter(r => isRemembered(r.app) && r.total > 0)
            .sort((a, b) => (progress[b.id]?.at || 0) - (progress[a.id]?.at || 0) || b.total - a.total);
        if (!rows.length) return '';
        const plan = store.get('khatma', null);
        const khatma = plan?.log ? Math.round((Object.values(plan.log).reduce((s, n) => s + n, 0) / ({ page: 604, juz: 30, hizb: 60 }[plan.unit] || 604)) * 100) : null;
        return html`
            <h2>${this.t('yourApps')}</h2>
            <div class="apps">
                ${rows.map(r => {
                    const p = progress[r.id];
                    const last7 = Array.from({ length: 7 }, (_, i) => r.days[dayKey(daysAgo(6 - i))] || 0);
                    const peak = Math.max(1, ...last7);
                    const detail = r.id === 'khatma' && khatma !== null ? this.t('khatma', { p: this.num(Math.min(100, khatma)) })
                        : p ? this.t('lastAt', { x: `${this.label(p.label)} · ${this.ago(p.at)}` }) : '';
                    return html`
                        <a class="app card" href=${freshUrl(r.app.id, p?.url) || r.app.path} style="--c:${r.app.color}" title=${p ? this.t('continue') : this.t('open')}>
                            <span class="logo">${icon(r.app.icon)}</span>
                            <span>
                                <strong>${pick(r.app.name, this.lang)}</strong>
                                ${detail ? html`<small>${detail}</small>` : ''}
                                <span class="counts">
                                    <span>${this.t('todayN', { n: this.num(r.days[dayKey()] || 0) })}</span>
                                    <span>${this.t('weekN', { n: this.num(sum(r.days, week)) })}</span>
                                    <span>${this.t('totalN', { n: this.num(r.total) })}</span>
                                </span>
                            </span>
                            <span class="spark" dir="ltr" aria-hidden="true">${last7.map(n => html`<span class=${n ? '' : 'zero'} style="height:${n ? Math.max(10, (n / peak) * 100) : 8}%"></span>`)}</span>
                        </a>`;
                })}
            </div>
        `;
    }

    renderSaved() {
        if (!this.saved?.length) return '';
        return html`
            <h2>${this.t('savedTitle')}</h2>
            <p class="hint">${this.t('savedHint')}</p>
            <div class="log">
                ${this.saved.map(sv => {
                    const app = appById(sv.app) || appById(sv.url.split('/')[1]) || { icon: 'bookmark', color: 'var(--bb-primary)', name: { en: '', ar: '', fr: '' } };
                    return html`
                        <div class="saved card" style="--c:${app.color}">
                            <a href=${freshUrl(app.id, sv.url)}>
                                <span class="logo">${icon(app.icon)}</span>
                                <span class="txt">
                                    <strong dir="auto">${sv.title || pick(app.name, this.lang)}</strong>
                                    ${sv.text ? html`<span class="excerpt" dir="auto">${sv.text}</span>` : ''}
                                    <small>${pick(app.name, this.lang)}${sv.ref && sv.ref !== sv.title ? html` · <span dir="auto">${sv.ref}</span>` : ''}</small>
                                </span>
                            </a>
                            <button class="icon-btn" @click=${() => removeSaved(sv.url)} title=${this.t('remove')} aria-label=${this.t('remove')}>${icon('bookmark_remove')}</button>
                        </div>`;
                })}
            </div>`;
    }

    renderLog() {
        if (!this.log.length) return '';
        const today = dayKey(), yesterday = dayKey(daysAgo(1));
        const time = t => this.fmt(new Date(t), { hour: 'numeric', minute: '2-digit' });
        let lastDay = '';
        return html`
            <h2>${this.t('recent')}</h2>
            <div class="log">
                ${this.log.slice(0, this.shownLog).map(e => {
                    const app = appById(e.app);
                    if (!isRemembered(app)) return '';
                    const day = dayKey(new Date(e.at));
                    const head = day !== lastDay
                        ? html`<div class="day">${day === today ? this.t('today') : day === yesterday ? this.t('yesterday')
                            : this.fmt(new Date(e.at), { weekday: 'long', day: 'numeric', month: 'long' })}</div>` : '';
                    lastDay = day;
                    const first = this.label(e.first), last = this.label(e.label);
                    const what = first && last && first !== last ? `${first} → ${last}` : last || first;
                    return html`${head}
                        <a class="entry card" href=${freshUrl(app.id, e.url) || app.path} style="--c:${app.color}">
                            <span class="logo">${icon(app.icon)}</span>
                            <span><strong>${pick(app.name, this.lang)}</strong>${what ? html`<small>${what}</small>` : ''}</span>
                            <span class="when"><b>${this.t('times', { n: this.num(e.n) })}</b>${time(e.start)}${e.at - e.start > 60000 ? `–${time(e.at)}` : ''}</span>
                        </a>`;
                })}
            </div>
            ${this.log.length > this.shownLog ? html`<button class="btn ghost" style="justify-self:center" @click=${() => (this.shownLog += PAGE)}>${this.t('showMore')}</button>` : ''}
        `;
    }

    render() {
        const days = getActivity();
        const active = Object.keys(days).filter(k => days[k] > 0).sort();
        const { current, best } = streaks(days);
        const apps = Object.values(this.all).filter(d => sum(d) > 0).length;
        const initial = this.name.trim().charAt(0).toUpperCase();
        return html`
            <bb-app-bar app="profile" heading=${this.t('title')}></bb-app-bar>
            <main>
                <section class="who card">
                    <span class="avatar">${initial || icon('person', 'fill')}</span>
                    <div>
                        <input .value=${this.name} maxlength="40" placeholder=${this.t('namePlaceholder')} aria-label=${this.t('namePlaceholder')}
                            @input=${e => this.setName(e.target.value)} />
                        <small>${active.length ? this.t('since', { d: this.fmt(new Date(`${active[0]}T12:00:00`), { day: 'numeric', month: 'long', year: 'numeric' }) }) : this.t('fresh')}</small>
                    </div>
                </section>
                ${this.renderSuggest()}

                <div class="tiles">
                    <div class="tile card">${icon('local_fire_department', 'fill')}<b>${this.num(current)}</b><small>${this.t('streak')}</small></div>
                    <div class="tile card">${icon('military_tech', 'fill')}<b>${this.num(best)}</b><small>${this.t('best')}</small></div>
                    <div class="tile card">${icon('calendar_month')}<b>${this.num(active.length)}</b><small>${this.t('activeDays')}</small></div>
                    <div class="tile card">${icon('bolt', 'fill')}<b>${this.num(sum(days))}</b><small>${this.t('total')}</small></div>
                    <div class="tile card">${icon('apps')}<b>${this.num(apps)}</b><small>${this.t('apps')}</small></div>
                </div>

                <bb-activity></bb-activity>
                ${this.renderCalendar(days)}
                ${active.length ? '' : html`<p class="empty card">${this.t('empty')}</p>`}
                ${this.renderApps()}
                ${this.renderSaved()}
                ${this.renderLog()}

                ${this.renderUnlock()}

                <h2>${this.t('viewTitle')}</h2>
                <section class="view card" id="view">
                    <div class="seg" role="group" aria-label=${this.t('viewTitle')}>
                        ${['auto', 'read', 'reel'].map(v => html`<button aria-pressed=${(this.viewMode || viewPref()) === v} @click=${() => this.setViewMode(v)}>
                            ${icon(v === 'auto' ? 'devices' : v === 'read' ? 'menu_book' : 'view_carousel')}<span>${this.t(v === 'auto' ? 'viewAuto' : v === 'read' ? 'viewRead' : 'viewReel')}</span></button>`)}
                    </div>
                    <small>${this.t('viewHint')}</small>
                </section>

                <bb-offline-card id="offline"></bb-offline-card>

                <h2 id="data">${this.t('data')}</h2>
                <section class="data card">
                    ${this.renderBackup()}
                    <div class="row">
                        <button class="btn ghost" @click=${() => this.exportProfile()}>${icon('download')}${this.t('export')}</button>
                        <button class="btn ghost" @click=${() => this.renderRoot.querySelector('input[type=file]').click()}>${icon('upload')}${this.t('import')}</button>
                        <input type="file" accept="application/json,.json" @change=${e => this.importProfile(e)} />
                    </div>
                    <small>${this.t('exportHint')}</small>
                    ${this.confirming ? html`
                        <small>${this.t('clearConfirm')}</small>
                        <div class="row">
                            <button class="btn ghost danger" @click=${() => { clearActivity(); this.confirming = false; }}>${icon('delete')}${this.t('clear')}</button>
                            <button class="btn ghost" @click=${() => (this.confirming = false)}>${this.t('cancel')}</button>
                        </div>
                    ` : html`<button class="btn ghost danger" @click=${() => (this.confirming = true)}>${icon('delete')}${this.t('clear')}</button>`}
                </section>
                <p class="note">${this.t('privacy')}</p>
            </main>
        `;
    }
}

customElements.get('profile-app') || customElements.define('profile-app', ProfileApp);
