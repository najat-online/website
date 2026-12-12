import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Tahiyyat al-masjid, greeting the mosque: two rakʿas before sitting (Bukhari 444), even during the Friday sermon
// (Muslim 875); and the etiquette of entering (Muslim 713).
const DOC = {
    lead: t('“When one of you enters the mosque, let him pray two rakʿas before he sits” (Bukhari 444, Muslim 714).',
        '«إِذَا دَخَلَ أَحَدُكُمُ الْمَسْجِدَ فَلْيَرْكَعْ رَكْعَتَيْنِ قَبْلَ أَنْ يَجْلِسَ» (البخاري ٤٤٤، مسلم ٧١٤).',
        '« Quand l’un de vous entre à la mosquée, qu’il prie deux rakʿas avant de s’asseoir » (Boukhari 444, Mouslim 714).'),
    sections: [
        {
            id: 'how', icon: 'mosque', title: t('Two rakʿas before you sit', 'ركعتان قبل الجلوس', 'Deux rakʿas avant de s’asseoir'),
            blocks: [
                { steps: [
                    { title: t('Enter with the right foot', 'ادخل باليمنى', 'Entre du pied droit'), text: t('Say: «O Allah, open for me the doors of Your mercy» (Muslim 713).', 'وقل: «اللهم افتح لي أبواب رحمتك» (مسلم ٧١٣).', 'Dis : « Ô Allah, ouvre-moi les portes de Ta miséricorde » (Mouslim 713).') },
                    { title: t('Pray two rakʿas', 'صلِّ ركعتين', 'Prie deux rakʿas'), text: t('Like any two rakʿas, silently, before sitting down.', 'كأي ركعتين، سرّاً، قبل أن تجلس.', 'Comme deux rakʿas ordinaires, à voix basse, avant de t’asseoir.') },
                    { title: t('Even during the sermon', 'ولو والإمام يخطب', 'Même pendant le sermon'), text: t('On Friday, if you come in while the imam is speaking, pray two short rakʿas, then sit (Muslim 875).', 'يوم الجمعة إن دخلت والإمام يخطب فصلِّ ركعتين خفيفتين ثم اجلس (مسلم ٨٧٥).', 'Le vendredi, si tu entres pendant que l’imam parle, prie deux rakʿas légères, puis assieds-toi (Mouslim 875).') }
                ] },
                { tip: t('Any prayer you pray on entering — a Sunnah or the obligatory prayer — counts as the greeting of the mosque. If the iqama is called, join the congregation.', 'وتجزئ عنها أي صلاة تصليها عند الدخول — سنة راتبة أو الفريضة. وإن أقيمت الصلاة فادخل مع الجماعة.', 'Toute prière faite en entrant — une sunna ou l’obligatoire — tient lieu de salutation de la mosquée. Si l’iqama est appelée, rejoins l’assemblée.') },
                { links: [{ href: '/al-mashy-ilal-masjid/', icon: 'directions_walk', label: t('To the mosque', 'إلى المسجد', 'À la mosquée') }, { href: '/salat-al-jumua/', icon: 'campaign', label: t('The Friday prayer', 'صلاة الجمعة', 'La prière du vendredi') }] }
            ]
        }
    ]
};

makeGuideApp('tahiyya', DOC, { ar: 'تحية المسجد', en: 'Greeting the mosque', fr: 'Salutation de la mosquée' }, { saveProgress });
