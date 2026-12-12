import { html } from '../lib/lit.js';
import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';
import './wird-builder.js';

// My daily wird: choose your deeds (<wird-builder>) and tick them each day, then why constancy matters more
// than quantity, and making up a missed wird. Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('A wird is the portion of worship you keep every day. Choose a few deeds you can hold to, tick them off, and grow it slowly.',
        'الورد نصيبك من العبادة كل يوم. اختر أعمالًا قليلة تقدر على المداومة عليها، وعلّم عليها، وزد فيها شيئًا فشيئًا.',
        'Le wird est ta part d’adoration de chaque jour. Choisis quelques œuvres que tu peux tenir, coche-les, et fais-le grandir doucement.'),
    sections: [
        {
            id: 'wird', icon: 'checklist', title: t('My wird', 'وردي', 'Mon wird'),
            blocks: [{ html: html`<wird-builder></wird-builder>` }]
        },
        {
            id: 'constancy', icon: 'repeat', title: t('Constancy', 'المداومة', 'La constance'),
            blocks: [
                H('“The most beloved deeds to Allah are the most constant, even if small.”',
                    '«أَحَبُّ الْأَعْمَالِ إِلَى اللَّهِ أَدْوَمُهَا وَإِنْ قَلَّ».',
                    '« Les œuvres les plus aimées d’Allah sont les plus constantes, même si elles sont peu nombreuses. »',
                    t('Bukhari 6464', 'البخاري ٦٤٦٤', 'Boukhari 6464')),
                H('“Whoever sleeps through his portion of the night, or part of it, and recites it between the Fajr prayer and the Dhuhr prayer, it is written for him as though he recited it at night.”',
                    '«مَنْ نَامَ عَنْ حِزْبِهِ أَوْ عَنْ شَيْءٍ مِنْهُ، فَقَرَأَهُ فِيمَا بَيْنَ صَلَاةِ الْفَجْرِ وَصَلَاةِ الظُّهْرِ، كُتِبَ لَهُ كَأَنَّمَا قَرَأَهُ مِنَ اللَّيْلِ».',
                    '« Celui qui dort et manque sa portion de la nuit, ou une partie, et la récite entre la prière du Fajr et celle du Dhouhr, cela lui est inscrit comme s’il l’avait récitée la nuit. »',
                    t('Muslim 747', 'مسلم ٧٤٧', 'Mouslim 747')),
                { tip: t('ʿAʾisha said: when he ﷺ did a deed, he kept it up (Muslim 746).', 'قالت عائشة: كان ﷺ إذا عمل عملًا أثبته (مسلم ٧٤٦).', 'ʿAïcha dit : quand il ﷺ faisait une œuvre, il la maintenait (Mouslim 746).') },
                { links: [
                    { href: '/adhkar-as-sabah-wal-masa/', icon: 'contrast', label: t('Morning and evening adhkar', 'أذكار الصباح والمساء', 'Invocations du matin et du soir') },
                    { href: '/al-misbaha/', icon: 'radio_button_checked', label: t('Tasbih', 'المسبحة', 'Le chapelet') }
                ] }
            ]
        }
    ]
};

makeGuideApp('wird', DOC, { ar: 'وردي اليومي', en: 'My daily wird', fr: 'Mon wird quotidien' }, { saveProgress });
