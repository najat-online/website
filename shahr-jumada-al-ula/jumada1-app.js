import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';
import { everyMonth } from '../lib/month-common.js';

// The month of Jumada al-Ula (5): its name, the battle of Muʾta, and a month without a special deed.
// Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('Jumada al-Ula is the fifth month. No deed is singled out for it, but it holds a lesson of courage: the battle of Muʾta.',
        'جمادى الأولى هو الشهر الخامس. لم يُخصّ بعبادة، لكن فيه درسًا في الشجاعة: غزوة مؤتة.',
        'Joumada al-Oula est le cinquième mois. Aucune œuvre ne lui est réservée, mais il porte une leçon de courage : la bataille de Mouʾta.'),
    sections: [
        {
            id: 'name', icon: 'thermostat', title: t('The name', 'التسمية', 'Le nom'),
            blocks: [
                { p: t('Jumada comes from jamad, “freezing”: the months were named when water froze in that season. The word is feminine, so one says Jumada al-Ula (the first), not al-Awwal.',
                    'جمادى من الجمود، لأن الماء كان يجمد في الموسم الذي سُمّيت فيه. والكلمة مؤنثة، فيُقال جمادى الأولى لا الأول.',
                    'Joumada vient de jamad, « gel » : les mois furent nommés quand l’eau gelait à cette saison. Le mot est féminin, on dit donc Joumada al-Oula (la première), non al-Awwal.') }
            ]
        },
        {
            id: 'muta', icon: 'flag', title: t('The battle of Muʾta (8 AH)', 'غزوة مؤتة (٨هـ)', 'La bataille de Mouʾta (8 H)'),
            blocks: [
                { p: t('Three thousand Muslims faced a far greater Byzantine army in the land of Sham. The Prophet ﷺ had named three leaders in turn:', 'واجه ثلاثة آلاف من المسلمين جيشًا روميًّا أكبر منهم بكثير في أرض الشام، وقد سمّى النبي ﷺ ثلاثة أمراء على التعاقب:', 'Trois mille musulmans affrontèrent une armée byzantine bien plus nombreuse au pays de Cham. Le Prophète ﷺ avait nommé trois chefs, l’un après l’autre :') },
                H('“If Zayd is killed, then Jaʿfar; and if Jaʿfar is killed, then ʿAbdullah ibn Rawaha.”', '«إِنْ قُتِلَ زَيْدٌ فَجَعْفَرٌ، وَإِنْ قُتِلَ جَعْفَرٌ فَعَبْدُ اللَّهِ بْنُ رَوَاحَةَ».', '« Si Zayd est tué, alors Jaʿfar ; et si Jaʿfar est tué, alors ʿAbdallah ibn Rawaha. »', t('Bukhari 4261 (Ibn ʿUmar)', 'البخاري ٤٢٦١ (ابن عمر)', 'Boukhari 4261 (Ibn ʿOumar)')),
                { p: t('All three fell as martyrs. Khalid ibn al-Walid then took the banner and brought the army back safely; the Prophet ﷺ called him “a sword of the swords of Allah”.', 'فاستُشهد الثلاثة، ثم أخذ الراية خالد بن الوليد فانحاز بالجيش سالمًا، وسمّاه النبي ﷺ «سيفًا من سيوف الله».', 'Tous trois tombèrent en martyrs. Khalid ibn al-Walid prit alors l’étendard et ramena l’armée saine et sauve ; le Prophète ﷺ l’appela « un sabre parmi les sabres d’Allah ».') },
                { links: [{ href: '/tartib-ahdath-as-sira/', icon: 'history', label: t('The Seerah in order', 'ترتيب أحداث السيرة', 'La Sira dans l’ordre') }] }
            ]
        },
        everyMonth(5)
    ]
};

makeGuideApp('jumada1', DOC, { ar: '٠٥ · شهر جمادى الأولى', en: '05 · The month of Jumada al-Ula', fr: '05 · Le mois de Joumada al-Oula' }, { saveProgress });
