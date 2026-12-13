import { html } from '../lib/lit.js';
import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';
import './group-khatma.js';

// The group khatma (الختمة الجماعية): share the 30 ajzāʾ among a group (<group-khatma>), then the reward of reading
// and of gathering on the Quran, and a word on a khatma for someone who has died. Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('Thirty people, one juz each, and the Quran is finished in a day. Type the names: the page shares out the parts and writes the message for your group.',
        'ثلاثون شخصًا، جزء لكل واحد، فيُختم القرآن في يوم. اكتب الأسماء: توزّع الصفحة الأجزاء وتكتب رسالة مجموعتك.',
        'Trente personnes, un juz chacune, et le Coran est terminé en un jour. Tape les noms : la page répartit les parts et écrit le message pour ton groupe.'),
    sections: [
        {
            id: 'khatma', icon: 'groups', title: t('Our khatma', 'ختمتنا', 'Notre khatma'),
            blocks: [{ html: html`<group-khatma></group-khatma>` }]
        },
        {
            id: 'reward', icon: 'star', title: t('Its reward', 'فضلها', 'Sa récompense'),
            blocks: [
                H('“Read the Quran, for it will come on the Day of Resurrection as an intercessor for its companions.”',
                    '«اقْرَءُوا الْقُرْآنَ فَإِنَّهُ يَأْتِي يَوْمَ الْقِيَامَةِ شَفِيعًا لِأَصْحَابِهِ».',
                    '« Lisez le Coran, car il viendra le Jour de la Résurrection intercéder pour ses compagnons. »',
                    t('Muslim 804', 'مسلم ٨٠٤', 'Mouslim 804')),
                H('“No people gather in one of the houses of Allah, reciting the Book of Allah and studying it together, but tranquillity descends upon them, mercy covers them, the angels surround them, and Allah mentions them to those with Him.”',
                    '«وَمَا اجْتَمَعَ قَوْمٌ فِي بَيْتٍ مِنْ بُيُوتِ اللَّهِ يَتْلُونَ كِتَابَ اللَّهِ وَيَتَدَارَسُونَهُ بَيْنَهُمْ إِلَّا نَزَلَتْ عَلَيْهِمُ السَّكِينَةُ، وَغَشِيَتْهُمُ الرَّحْمَةُ، وَحَفَّتْهُمُ الْمَلَائِكَةُ، وَذَكَرَهُمُ اللَّهُ فِيمَنْ عِنْدَهُ».',
                    '« Des gens ne se réunissent pas dans une maison d’Allah pour réciter le Livre d’Allah et l’étudier ensemble sans que la sérénité ne descende sur eux, que la miséricorde ne les couvre, que les anges ne les entourent et qu’Allah ne les mentionne auprès de ceux qui sont près de Lui. »',
                    t('Muslim 2699', 'مسلم ٢٦٩٩', 'Mouslim 2699'))
            ]
        },
        {
            id: 'deceased', icon: 'favorite', title: t('For someone who has died', 'عن ميّت', 'Pour un défunt'),
            blocks: [
                { p: t('Whether the reward of reciting the Quran reaches the dead is a matter on which the scholars differ. What is agreed on: duʿa for them, charity on their behalf and the ongoing charity they left (Muslim 1631). So with the khatma, pray for them by name, and give something in their name.',
                    'وصول ثواب قراءة القرآن إلى الميت مسألة اختلف فيها العلماء. والمتفق عليه: الدعاء له، والصدقة عنه، وصدقته الجارية (مسلم ١٦٣١). فادعُ له باسمه مع الختمة، وتصدّق عنه بشيء.',
                    'Que la récompense de la récitation atteigne le défunt est une question où les savants divergent. Ce qui fait l’accord : l’invocation pour lui, l’aumône en son nom et l’aumône continue qu’il a laissée (Mouslim 1631). Avec la khatma, prie donc pour lui par son nom, et donne quelque chose en son nom.') },
                { links: [
                    { href: '/mukhattat-al-khatma/', icon: 'event_note', label: t('My own khatma plan', 'مخطّط ختمتي', 'Mon plan de khatma') },
                    { href: '/sijill-as-sadaqat/', icon: 'volunteer_activism', label: t('My sadaqa log', 'سجلّ صدقاتي', 'Mon journal d’aumônes') },
                    { href: '/al-janaza/', icon: 'local_florist', label: t('The funeral', 'الجنازة', 'Les funérailles') }
                ] }
            ]
        }
    ]
};

makeGuideApp('groupkhatma', DOC, { ar: 'الختمة الجماعية', en: 'Group khatma', fr: 'Khatma en groupe' }, { saveProgress });
