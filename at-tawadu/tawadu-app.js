import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Humility and pride: what pride is (and is not), its punishment, humility raises, the Prophet's humility, and
// signs to check yourself. Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('Iblis was the first to be proud: “I am better than him” (7:12). Humility is the opposite: knowing your place before Allah, and so never looking down on anyone.',
        'أول من تكبّر إبليس: «أَنَا خَيْرٌ مِّنْهُ» (الأعراف: ١٢). والتواضع ضدّه: أن تعرف قدرك أمام الله، فلا تحتقر أحدًا.',
        'Iblis fut le premier orgueilleux : « Je suis meilleur que lui » (7:12). L’humilité en est l’inverse : connaître sa place devant Allah, et donc ne mépriser personne.'),
    sections: [
        {
            id: 'kibr', icon: 'trending_down', title: t('What pride is', 'ما الكبر؟', 'Ce qu’est l’orgueil'),
            blocks: [
                H('“No one will enter Paradise who has an atom’s weight of pride in his heart.” A man said: “A man likes his clothes and shoes to be nice.” He said: “Allah is beautiful and loves beauty. Pride is rejecting the truth and looking down on people.”',
                    '«لَا يَدْخُلُ الْجَنَّةَ مَنْ كَانَ فِي قَلْبِهِ مِثْقَالُ ذَرَّةٍ مِنْ كِبْرٍ». قال رجل: إن الرجل يحب أن يكون ثوبه حسنًا ونعله حسنة. قال: «إِنَّ اللَّهَ جَمِيلٌ يُحِبُّ الْجَمَالَ، الْكِبْرُ بَطَرُ الْحَقِّ وَغَمْطُ النَّاسِ».',
                    '« N’entrera pas au Paradis celui qui a dans le cœur le poids d’un atome d’orgueil. » Un homme dit : « On aime avoir de beaux habits et de belles chaussures. » Il dit : « Allah est beau et aime la beauté. L’orgueil, c’est rejeter la vérité et mépriser les gens. »',
                    t('Muslim 91', 'مسلم ٩١', 'Mouslim 91')),
                { tip: t('Looking nice is not pride; refusing the truth when it is shown to you, and despising people, is.', 'التجمّل ليس كبرًا، والكبر ردّ الحق إذا ظهر لك، واحتقار الناس.', 'Être bien mis n’est pas de l’orgueil ; refuser la vérité qu’on te montre et mépriser les gens, si.') },
                { verse: [31, 18, 18] }
            ]
        },
        {
            id: 'tawadu', icon: 'trending_up', title: t('Humility raises', 'التواضع يرفع', 'L’humilité élève'),
            blocks: [
                H('“Charity does not decrease wealth, Allah increases a servant who forgives only in honour, and no one humbles himself for Allah but Allah raises him.”',
                    '«مَا نَقَصَتْ صَدَقَةٌ مِنْ مَالٍ، وَمَا زَادَ اللَّهُ عَبْدًا بِعَفْوٍ إِلَّا عِزًّا، وَمَا تَوَاضَعَ أَحَدٌ لِلَّهِ إِلَّا رَفَعَهُ اللَّهُ».',
                    '« L’aumône ne diminue pas les biens, Allah n’augmente le serviteur qui pardonne qu’en honneur, et nul ne s’humilie pour Allah sans qu’Allah l’élève. »',
                    t('Muslim 2588', 'مسلم ٢٥٨٨', 'Mouslim 2588')),
                { verse: [25, 63, 63] },
                { list: [
                    t('He ﷺ served his family at home (Bukhari 676), mended his shoe and milked his sheep.', 'كان ﷺ في مهنة أهله (البخاري ٦٧٦)، يخصف نعله ويحلب شاته.', 'Il ﷺ servait sa famille (Boukhari 676), raccommodait sa sandale et trayait sa brebis.'),
                    t('He greeted children (Bukhari 6247) and sat with the poor.', 'وكان يسلّم على الصبيان (البخاري ٦٢٤٧)، ويجالس الفقراء.', 'Il saluait les enfants (Boukhari 6247) et s’asseyait avec les pauvres.')
                ] }
            ]
        },
        {
            id: 'check', icon: 'fact_check', title: t('Check yourself', 'افحص نفسك', 'Examine-toi'),
            blocks: [
                { check: { id: 'tawadu.self', items: [
                    { text: t('I accept the truth even from someone younger or less educated', 'أقبل الحق ولو ممّن هو أصغر مني أو أقل علمًا', 'J’accepte la vérité même d’un plus jeune ou moins instruit') },
                    { text: t('I say “I was wrong” without excuses', 'أقول «أخطأت» بلا أعذار', 'Je dis « je me suis trompé » sans excuses') },
                    { text: t('I greet first, including those below me in status', 'أبدأ بالسلام، ولو على من هو دوني', 'Je salue le premier, y compris ceux de rang inférieur') },
                    { text: t('I help at home and do small tasks without feeling diminished', 'أساعد في البيت وأقوم بالأعمال الصغيرة دون أن أستنقص نفسي', 'J’aide à la maison et fais de petites tâches sans me sentir diminué') },
                    { text: t('I do not mock anyone’s accent, origin or job', 'لا أسخر من لهجة أحد أو أصله أو عمله', 'Je ne me moque de l’accent, de l’origine ou du métier de personne') }
                ] } },
                { links: [{ href: '/al-akhlaq-wal-adat-al-hasana/', icon: 'self_improvement', label: t('Good character', 'الأخلاق', 'Le bon caractère') }] }
            ]
        }
    ]
};

makeGuideApp('tawadu', DOC, { ar: 'التواضع والكبر', en: 'Humility and pride', fr: 'L’humilité et l’orgueil' }, { saveProgress });
