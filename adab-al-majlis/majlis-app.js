import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// The etiquette of gatherings and speech: where to sit, whispering, the tongue, arguing, and the expiation of a
// gathering. Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('A gathering is either a garden or a trap: what is said in it is written. A few courtesies make it a place of mercy.',
        'المجلس إما روضة وإما فخّ: كل ما يقال فيه مكتوب. وآداب قليلة تجعله مجلس رحمة.',
        'Une assemblée est soit un jardin, soit un piège : ce qui s’y dit est écrit. Quelques courtoisies en font un lieu de miséricorde.'),
    sections: [
        {
            id: 'sit', icon: 'chair', title: t('Sitting', 'الجلوس', 'S’asseoir'),
            blocks: [
                { verse: [58, 11, 11] },
                H('He ﷺ forbade that a man be made to rise from his seat so that another may sit in it; rather, make room and widen.',
                    'نهى ﷺ أن يُقام الرجل من مجلسه ويجلس فيه آخر، ولكن تفسّحوا وتوسّعوا.',
                    'Il ﷺ interdit qu’on fasse lever un homme de sa place pour qu’un autre s’y asseye ; mais faites de la place et élargissez.',
                    t('Bukhari 6270', 'البخاري ٦٢٧٠', 'Boukhari 6270')),
                { p: t('When we came to the Prophet ﷺ, each of us sat where the gathering ended (Abu Dawud 4825, graded sahih by al-Albani).', 'وكانوا إذا أتوا النبي ﷺ جلس أحدهم حيث ينتهي المجلس (أبو داود ٤٨٢٥، وصححه الألباني).', 'Quand nous venions auprès du Prophète ﷺ, chacun s’asseyait là où finissait l’assemblée (Abou Daoud 4825, jugé authentique par al-Albani).') },
                H('“When you are three, two should not converse privately apart from the third, until you mix with people, for that would sadden him.”',
                    '«إِذَا كُنْتُمْ ثَلَاثَةً فَلَا يَتَنَاجَى رَجُلَانِ دُونَ الْآخَرِ حَتَّى تَخْتَلِطُوا بِالنَّاسِ، أَجْلَ أَنْ يُحْزِنَهُ».',
                    '« Quand vous êtes trois, que deux ne conversent pas en aparté sans le troisième, jusqu’à ce que vous vous mêliez aux gens, car cela l’attristerait. »',
                    t('Bukhari 6290', 'البخاري ٦٢٩٠', 'Boukhari 6290'))
            ]
        },
        {
            id: 'tongue', icon: 'record_voice_over', title: t('Speaking', 'الكلام', 'Parler'),
            blocks: [
                H('“Whoever believes in Allah and the Last Day, let him say what is good or keep silent.”',
                    '«مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ».',
                    '« Que celui qui croit en Allah et au Jour dernier dise du bien ou se taise. »',
                    t('Bukhari 6018', 'البخاري ٦٠١٨', 'Boukhari 6018')),
                H('“A servant may say a word without thinking about it, and by it he slips into the Fire further than the distance between east and west.”',
                    '«إِنَّ الْعَبْدَ لَيَتَكَلَّمُ بِالْكَلِمَةِ مَا يَتَبَيَّنُ فِيهَا، يَزِلُّ بِهَا فِي النَّارِ أَبْعَدَ مِمَّا بَيْنَ الْمَشْرِقِ».',
                    '« Le serviteur prononce une parole sans y réfléchir, et par elle il glisse dans le Feu plus loin que la distance entre l’orient et l’occident. »',
                    t('Bukhari 6477', 'البخاري ٦٤٧٧', 'Boukhari 6477')),
                { p: t('“I guarantee a house on the edge of Paradise for whoever leaves arguing, even when he is right” (Abu Dawud 4800, graded hasan by al-Albani).', '«أَنَا زَعِيمٌ بِبَيْتٍ فِي رَبَضِ الْجَنَّةِ لِمَنْ تَرَكَ الْمِرَاءَ وَإِنْ كَانَ مُحِقًّا» (أبو داود ٤٨٠٠، وحسّنه الألباني).', '« Je garantis une maison aux abords du Paradis à qui délaisse la dispute, même s’il a raison » (Abou Daoud 4800, jugé hasan par al-Albani).') },
                { cards: [
                    { icon: 'hearing', title: t('Listen', 'أنصت', 'Écoute'), text: t('Let the speaker finish; do not cut in.', 'دع المتكلم يُتمّ، ولا تقاطعه.', 'Laisse l’autre finir ; ne l’interromps pas.') },
                    { icon: 'volume_down', title: t('Lower your voice', 'اخفض صوتك', 'Baisse la voix'), text: t('“And lower your voice” (31:19).', '«وَاغْضُضْ مِن صَوْتِكَ» (لقمان: ١٩).', '« Et baisse ta voix » (31:19).') },
                    { icon: 'block', title: t('No backbiting', 'لا غيبة', 'Pas de médisance'), text: t('If someone absent is mentioned badly, defend him or change the subject.', 'إن ذُكر غائب بسوء فذُبّ عنه أو غيّر الحديث.', 'Si un absent est mal évoqué, défends-le ou change de sujet.') },
                    { icon: 'sentiment_satisfied', title: t('Kind words', 'الكلمة الطيبة', 'La bonne parole'), text: t('A good word is charity.', 'والكلمة الطيبة صدقة.', 'La bonne parole est une aumône.') }
                ] }
            ]
        },
        {
            id: 'end', icon: 'logout', title: t('Ending a gathering', 'كفارة المجلس', 'Clore une assemblée'),
            blocks: [
                H('“Whoever sits in a gathering with much idle talk, and says before rising: Glory be to You, O Allah, and praise; I bear witness that there is no god but You; I seek Your forgiveness and turn to You in repentance, what happened in that gathering is forgiven him.”',
                    '«مَنْ جَلَسَ فِي مَجْلِسٍ فَكَثُرَ فِيهِ لَغَطُهُ فَقَالَ قَبْلَ أَنْ يَقُومَ مِنْ مَجْلِسِهِ ذَلِكَ: سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا أَنْتَ، أَسْتَغْفِرُكَ وَأَتُوبُ إِلَيْكَ، إِلَّا غُفِرَ لَهُ مَا كَانَ فِي مَجْلِسِهِ ذَلِكَ».',
                    '« Celui qui s’assied dans une assemblée où l’on a beaucoup parlé pour rien, et dit avant de se lever : Gloire à Toi, ô Allah, et louange ; j’atteste qu’il n’y a de divinité que Toi ; je Te demande pardon et je me repens à Toi, ce qui s’est passé dans cette assemblée lui est pardonné. »',
                    t('al-Tirmidhi 3433, graded sahih by al-Albani', 'الترمذي ٣٤٣٣، وصححه الألباني', 'at-Tirmidhi 3433, jugé authentique par al-Albani')),
                { links: [{ href: '/hifz-al-lisan/', icon: 'record_voice_over', label: t('Guarding the tongue', 'حفظ اللسان', 'Garder sa langue') }] }
            ]
        }
    ]
};

makeGuideApp('majlis', DOC, { ar: 'آداب المجلس والحديث', en: 'Gatherings and speech', fr: 'Assemblées et paroles' }, { saveProgress });
