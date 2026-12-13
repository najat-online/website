import { html } from '../lib/lit.js';
import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';
import './recite-record.js';

// Record your recitation (سجّل تلاوتك): record a verse and compare it with a reciter (<recite-record>), then what to
// listen for, and that a teacher is still the way. Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('Listen to a verse from a reciter, record yourself, then hear both one after the other: the differences stand out.',
        'استمع إلى الآية من قارئ، وسجّل تلاوتك، ثم اسمعهما متتاليين: تظهر لك الفروق.',
        'Écoute un verset par un récitateur, enregistre-toi, puis écoute les deux à la suite : les différences ressortent.'),
    sections: [
        {
            id: 'record', icon: 'mic', title: t('Record', 'سجّل', 'Enregistrer'),
            blocks: [{ html: html`<recite-record></recite-record>` }]
        },
        {
            id: 'listen', icon: 'hearing', title: t('What to listen for', 'إلى ماذا تنتبه؟', 'À quoi faire attention'),
            blocks: [
                { list: [
                    t('The letters from their right place: ح and ه, ع and ء, ص and س, ض, ظ, ق.', 'مخارج الحروف: الحاء والهاء، والعين والهمزة، والصاد والسين، والضاد والظاء والقاف.', 'Les lettres à leur place : ح et ه, ع et ء, ص et س, ض, ظ, ق.'),
                    t('The long vowels: two counts, and the longer madd where it is due.', 'المدود: حركتان للمد الطبيعي، وإطالة المد الفرعي في موضعه.', 'Les voyelles longues : deux temps, et le madd plus long là où il est dû.'),
                    t('Ghunna on نّ and مّ, and the rules of the silent nun and tanwin.', 'الغنة في النون والميم المشددتين، وأحكام النون الساكنة والتنوين.', 'La ghunna sur نّ et مّ, et les règles du noun sakin et du tanwin.'),
                    t('Where you stop and start: not in the middle of a meaning.', 'الوقف والابتداء: لا تقف في وسط المعنى.', 'Où tu t’arrêtes et reprends : pas au milieu d’un sens.'),
                    t('The teaching recitation of al-Husary reads slowly, with a pause after each verse to repeat.', 'قراءة الحصري المعلّم بطيئة، مع وقفة بعد كل آية لتردّد.', 'La récitation pédagogique d’al-Husary lit lentement, avec une pause après chaque verset pour répéter.')
                ] },
                H('“The best of you are those who learn the Quran and teach it.”', '«خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ».', '« Les meilleurs d’entre vous sont ceux qui apprennent le Coran et l’enseignent. »', t('Bukhari 5027', 'البخاري ٥٠٢٧', 'Boukhari 5027')),
                { tip: t('A recording helps you hear yourself; it does not replace reading to a teacher, who hears what you cannot.', 'التسجيل يعينك على سماع نفسك، ولا يغني عن القراءة على شيخ يسمع ما لا تسمعه.', 'L’enregistrement t’aide à t’entendre ; il ne remplace pas la lecture devant un enseignant, qui entend ce que tu n’entends pas.'), icon: 'school' },
                { links: [
                    { href: '/at-tajwid/', icon: 'record_voice_over', label: t('Tajwid', 'التجويد', 'Le tajwid') },
                    { href: '/al-muqri/', icon: 'repeat', label: t('Muqri: repeat after the reciter', 'المقرئ: ردّد خلف القارئ', 'Muqri : répéter après le récitateur') },
                    { href: '/mukhattat-al-hifz/', icon: 'psychology', label: t('Memorisation planner', 'مخطّط الحفظ', 'Planificateur de mémorisation') }
                ] }
            ]
        }
    ]
};

makeGuideApp('record', DOC, { ar: 'سجّل تلاوتك', en: 'Record your recitation', fr: 'Enregistre ta récitation' }, { saveProgress });
